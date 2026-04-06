from flask import Blueprint, request, jsonify
from flask_jwt_extended import (
    verify_jwt_in_request,
    get_jwt_identity,
    get_jwt,
    create_access_token,
    set_access_cookies,
)
from ..utils import generate_unique_ID, error_response
from ..config import connect_db
from .helpers import authorization_required
from datetime import datetime, timezone, timedelta

posts_bp = Blueprint("posts", __name__)


@posts_bp.before_request
def check_jwt():
    verify_jwt_in_request()


@posts_bp.after_request
def renew_access_token(response):
    try:
        jwt = get_jwt()
        user_id, exp_timestamp = [jwt["sub"], jwt["exp"]]

        current_time = datetime.now(timezone.utc)
        target_timestamp = datetime.timestamp(current_time + timedelta(hours=1))
        if target_timestamp > exp_timestamp:
            access_token = create_access_token(identity=user_id, expires_delta=None)
            set_access_cookies(response, access_token)
        return response
    except (RuntimeError, KeyError):
        return response


@posts_bp.route("/", methods=["POST"])
def new_post():
    user_id = get_jwt_identity()
    db_connection = connect_db()
    cursor = db_connection.cursor()
    username_row = cursor.execute(
        """ SELECT username FROM users WHERE id = ? """, (user_id,)
    ).fetchone()
    if not username_row:
        error_response["message"] = "USER_NOT_FOUND"
        return jsonify(error_response), 400
    (username,) = username_row

    if not request.is_json:
        error_response["message"] = "Invalid request body object"
        return jsonify(error_response), 400

    post_dict = request.get_json()
    post_id = generate_unique_ID()
    post_title = post_dict.get("title", "").strip()
    post_text = post_dict.get("text", "").strip()

    if not post_title:
        error_response["message"] = "TITLE MISSING"
        error_response["type"] = "title"
        return jsonify(error_response), 400

    if not post_text:
        error_response["message"] = "TEXT MISSING"
        error_response["type"] = "text"
        return jsonify(error_response), 400

    cursor.execute(
        """INSERT INTO posts (id,user_id,author,title,text) VALUES(?,?,?,?,?) """,
        (
            post_id,
            user_id,
            username,
            post_title,
            post_text,
        ),
    )
    if cursor.rowcount < 1:
        error_response["message"] = "NEW_POST_DB_ERROR"
        return jsonify(error_response), 400
    db_connection.commit()
    db_connection.close()
    return {"success": True}


@posts_bp.route("/", methods=["GET"])
def get_posts_list():
    sort_options = {
        "newest": "created_at DESC ",
        "comments": "comments_count DESC ",
        "random": "RANDOM() ",
    }
    sortby = request.args.get("sortby", "newest")
    selected_option = sort_options.get(sortby, sort_options["newest"])

    sql_query = f"SELECT * FROM posts ORDER BY {selected_option}"
    db_connection = connect_db()
    cursor = db_connection.cursor()
    posts_list = cursor.execute(sql_query).fetchall()
    posts_list = [dict(row) for row in posts_list]
    return {"success": True, "data": posts_list}


@posts_bp.route("/user-posts",methods=["GET"])
def get_user_posts():
    user_id = get_jwt_identity()
    db_connection = connect_db()
    cursor = db_connection.cursor()
    posts_list = cursor.execute("""SELECT * FROM posts WHERE user_id = ? ORDER BY created_at DESC""",(user_id,)).fetchall()
    posts_list=[dict(row) for row in posts_list]
    return {"success": True, "data": posts_list}



@posts_bp.route("/<string:post_id>", methods=["GET"])
def get_post(post_id):
    if not post_id:
        error_response["message"] = "POST_ID_MISSING"
        return jsonify(error_response), 400
    db_connection = connect_db()
    cursor = db_connection.cursor()
    post_details = cursor.execute(
        """ SELECT * FROM posts WHERE id = ? """, (post_id,)
    ).fetchone()

    if not post_details:
        error_response["message"] = "POST_NOT_FOUND"
        db_connection.close()
        return jsonify(error_response), 404

    post_details = dict(post_details)

    post_comments_list = cursor.execute(
        """ SELECT * FROM comments WHERE post_id = ? ORDER BY created_at DESC""", (post_id,)
    ).fetchall()
    post_comments_list = [dict(row) for row in post_comments_list]
    db_connection.close()
    return {
        "success": True,
        "data": {"post": post_details, "comments": post_comments_list},
    }


@posts_bp.route("/<string:post_id>", methods=["POST"])
def new_comment(post_id):
    if not request.is_json:
        error_response["message"] = "Invalid request body object"
        return jsonify(error_response), 400
    user_id = get_jwt_identity()
    db_connection = connect_db()
    cursor = db_connection.cursor()
    (username,) = cursor.execute(
        """ SELECT username FROM users WHERE id = ? """, (user_id,)
    ).fetchone()

    comment_text = request.get_json().get("comment_text", "").strip()
    if not comment_text:
        error_response["message"] = "COMMENT_TEXT_MISSING"
        return jsonify(error_response), 400
    if len(comment_text) < 1:
        error_response["message"] = "COMMENT_TEXT_INVALID"
        return jsonify(error_response), 400
    new_comment_tuple = (generate_unique_ID(), post_id, username, comment_text)
    cursor.execute(
        """INSERT INTO comments (id,post_id,username,comment_text) VALUES(?,?,?,?) """,
        new_comment_tuple,
    )
    db_connection.commit()
    db_connection.close()

    if cursor.rowcount < 1:
        error_response["message"] = "POST_NOT_FOUND"
        return jsonify(error_response), 404

    return {"success": True}


@posts_bp.route("/<string:post_id>", methods=["PUT"])
@authorization_required
def update_post(post_id):
    if not request.is_json:
        error_response["message"] = "Invalid request body object"
        return jsonify(error_response), 400
    req_body = request.get_json()
    new_title = req_body.get("title", "").strip()
    new_text = req_body.get("text", "").strip()
    if not new_title or not new_text:
        error_response["message"] = "TITLE_OR_TEXT_MISSING"
        return jsonify(error_response), 400

    db_connection = connect_db()
    cursor = db_connection.cursor()
    cursor.execute(
        """ UPDATE posts SET title = ?, text = ? WHERE id = ?""",
        (
            new_title,
            new_text,
            post_id,
        ),
    )
    db_connection.commit()
    db_connection.close()
    if cursor.rowcount < 1:
        error_response["message"] = "POST_NOT_FOUND"
        return jsonify(error_response), 404
    return {"success": True}


@posts_bp.route("/<string:post_id>", methods=["DELETE"])
@authorization_required
def delete_post(post_id):
    db_connection = connect_db()
    cursor = db_connection.cursor()
    cursor.execute(""" DELETE FROM posts WHERE id = ? """, (post_id,))
    db_connection.commit()
    db_connection.close()
    if cursor.rowcount < 1:
        error_response["message"] = "POST_NOT_FOUND"
        return jsonify(error_response), 404
    return {
        "success": True,
    }

