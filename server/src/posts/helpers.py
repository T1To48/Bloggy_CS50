from functools import wraps
from flask import request,jsonify
from flask_jwt_extended import get_jwt_identity
from ..config import connect_db
from ..utils.constants import error_response
def authorization_required(func):
    @wraps(func)
    def wrapper(post_id,*args,**kwargs):
        token_user_id=get_jwt_identity()
        db_connection=connect_db()
        cursor=db_connection.cursor()
        post_row=cursor.execute(""" SELECT user_id FROM posts WHERE id = ? """,(post_id,))

        if not post_row:
            error_response["message"]="POST_NOT_FOUND"
            return jsonify(error_response), 404
        post_row=dict(post_row.fetchone())
        if post_row["user_id"] != token_user_id:
            error_response["message"]="UNAUTHORIZED_ACCESS"
            return jsonify(error_response)
        return func(post_id,*args,**kwargs)
    return wrapper

        