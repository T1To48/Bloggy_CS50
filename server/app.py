from flask import Flask, jsonify
from flask_jwt_extended import JWTManager, unset_access_cookies
from src.users import users_bp
from src.posts import posts_bp
from src.config import jwt_config, generate_tables_ifnot_exist
from flask_cors import CORS

app = Flask(__name__)
CORS(
    app,
    supports_credentials=True,
    origins=["http://192.168.1.95:5173"],
    methods=["POST", "GET", "PUT", "DELETE"],
)
app.url_map.strict_slashes = False


app.config.update(jwt_config)

jwt = JWTManager(app)

app.register_blueprint(users_bp, url_prefix="/user")
app.register_blueprint(posts_bp, url_prefix="/posts")
generate_tables_ifnot_exist()


@jwt.unauthorized_loader
def handle_missing_token(_):
    return jsonify({"success": False, "error": "TOKEN_MISSING"}), 401


@jwt.expired_token_loader
def handle_expired_token(_, __):
    response = jsonify({"success": False, "error": "TOKEN_EXPIRED"})
    unset_access_cookies(response)
    return response, 401


@jwt.invalid_token_loader
def handle_invalid_token(_):
    return jsonify({"success": False, "error": "TOKEN_INVALID"}), 401

print(app.url_map)

if __name__ == "__main__":
    app.run(debug=True)
