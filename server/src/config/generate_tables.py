from .connect_db import connect_db
from ..users import users_table
from ..posts import posts_table,comments_table,increment_comments_trigger

def generate_tables_ifnot_exist():
    db_conn=connect_db()
    cursor=db_conn.cursor()
    tables = "\n".join([users_table,posts_table,comments_table,increment_comments_trigger])
    cursor.executescript(tables)
    db_conn.commit()
    db_conn.close()
    