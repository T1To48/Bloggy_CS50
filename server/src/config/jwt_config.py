import os
from dotenv import load_dotenv
from datetime import timedelta

jwt_issuer=os.getenv("JWT_ISSUER")

jwt_config = {
"JWT_SECRET_KEY":os.getenv("JWT_SECRET_KEY"),
"JWT_ENCODE_ISSUER":jwt_issuer,
"JWT_DECODE_ISSUER":jwt_issuer,
"JWT_SESSION_COOKIE":False,
"JWT_ACCESS_TOKEN_EXPIRES" : timedelta(days=7),
"JWT_ALGORITHM":"HS256",
"JWT_TOKEN_LOCATION":["cookies"],
"JWT_ACCESS_COOKIE_NAME":"access_token",
"JWT_COOKIE_SAMESITE":"Lax",
# "JWT_COOKIE_SECURE": True, # in production only
"JWT_COOKIE_SECURE": False,
"JWT_COOKIE_CSRF_PROTECT":False,
}