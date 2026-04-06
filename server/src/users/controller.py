from flask import Blueprint, request, jsonify
from flask_jwt_extended import create_access_token, set_access_cookies, unset_access_cookies,jwt_required
from sqlite3 import IntegrityError
from werkzeug.security import check_password_hash
from ..config import connect_db
from ..utils import (
    generate_unique_ID,
    remove_white_spaces,
    is_username_valid,
    is_email_valid,
    is_password_valid,
    hash_password,
    error_response
)

users_bp = Blueprint("users", __name__)


@users_bp.route("/register", methods=["POST"])
def register():

    if not request.is_json:
        error_response["message"] = "Invalid request body object"
        return jsonify(error_response), 400
    user_data = request.get_json()
    username = user_data.get("username")
    email = user_data.get("email")
    password = user_data.get("password")
    if not is_email_valid(email):
        error_response["message"] = "Invalid Email Address"
        error_response["type"]="email"
        return jsonify(error_response), 400
    if not is_username_valid(username, 3):
        error_response["message"] = "Spaces are not allowed"
        error_response["type"]="username"
        return jsonify(error_response), 400
    if not is_password_valid(password):
        error_response["message"] = "Invalid Password"
        error_response["type"]="password"
        return jsonify(error_response), 400

    username, email = remove_white_spaces([username, email])
    id = generate_unique_ID()
    password_hash = hash_password(password)
    db_connection = connect_db()
    cursor = db_connection.cursor()
    try:
        cursor.execute(
            """INSERT INTO users VALUES(?,?,?,?)""",
            (id, username, email, password_hash),
        )
        db_connection.commit()
        return jsonify({"success": True, "data": "Registered Successfully"})
    except IntegrityError as e:
        e=str(e)
        error_response["message"]=e
        is_unique,field=e.split(".")

        if is_unique == "UNIQUE constraint failed: users":
            if field == "email":
                error_response["message"]="Email Address Already In Use"
                error_response["type"]="email"
            elif field == "username":
                error_response["message"]="Username Already In Use"
                error_response["type"]="username"

        return jsonify(error_response), 409
    finally:
        db_connection.close()


@users_bp.route("/login", methods=["POST"])
def login():
    if not request.is_json:
        error_response["message"] = "Invalid request body object"
        return jsonify(error_response), 400
    user_data = request.get_json()
    email = user_data.get("email")
    password = user_data.get("password")
    if not is_email_valid(email):
        error_response["message"] = "Invalid Email Address"
        error_response["type"]="email"
        return jsonify(error_response), 400
    # if not is_password_valid(password):
    #     error_response["message"] = "Invalid Password"
    #     error_response["type"]="password"
    #     return jsonify(error_response), 400
    email = remove_white_spaces([email])[0]
    db_connection = connect_db()
    cursor = db_connection.cursor()
    response = cursor.execute(
        """SELECT * FROM users WHERE email = ? """, (email,)
    ).fetchone()

    db_connection.close()
    if not response:
        error_response["message"] = "Email Address Not Found"
        error_response["type"]="email"
        return jsonify(error_response), 401

    response = dict(response)
    password_hash = response.get("password_hash")
    user_id=response.get("id")
    is_password_correct = check_password_hash(password_hash, password)

    if not is_password_correct:
        error_response["message"] = "Incorrect Password"
        error_response["type"]="password"
        return jsonify(error_response), 401
    del response["password_hash"]
    response = jsonify({"success": True, "data": response})
    access_token = create_access_token(identity=user_id,expires_delta=None)
    set_access_cookies(response,access_token)
    return response


@users_bp.route("/logout",methods=["POST"])
def logout():
    response=jsonify({"success": True, "data": "USER_LOGGED_OUT"})
    unset_access_cookies(response)
    return response


@users_bp.route("/check-auth",methods=["GET"])
@jwt_required()
def check_auth():
    return jsonify({"success":True})