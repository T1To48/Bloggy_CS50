posts_table = """
CREATE TABLE IF NOT EXISTS posts(
id CHAR(36) PRIMARY KEY,
user_id CHAR(36),
author VARCHAR(100) NOT NULL, 
title TEXT NOT NULL,
text TEXT NOT NULL,
comments_count INTEGER DEFAULT 0,
created_at TEXT DEFAULT(current_timestamp),
FOREIGN KEY (author) REFERENCES users(username),
FOREIGN KEY (user_id) REFERENCES users(id)
);
"""

comments_table = """
CREATE TABLE IF NOT EXISTS comments(
id CHAR(36) PRIMARY KEY,
post_id CHAR(36),
username VARCHAR(100) NOT NULL,
comment_text TEXT NOT NULL,
created_at TEXT DEFAULT(current_timestamp),
FOREIGN KEY (username) REFERENCES users(username),
FOREIGN KEY (post_id) REFERENCES posts(id) ON DELETE CASCADE
);
"""
