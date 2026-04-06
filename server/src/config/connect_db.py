import sqlite3


def connect_db():
    connection = sqlite3.connect("src/config/bloggy.db")
    connection.row_factory = sqlite3.Row
    connection.execute("PRAGMA foreign_keys = ON")
    return connection
