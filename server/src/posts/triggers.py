increment_comments_trigger = """
CREATE TRIGGER IF NOT EXISTS increment_comments_count
AFTER INSERT ON comments
FOR EACH ROW
BEGIN
    UPDATE posts
    SET comments_count = comments_count+1
    WHERE id=NEW.post_id;
END;
"""
 