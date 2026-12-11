import sqlite3
from pathlib import Path
from fastapi import APIRouter

router = APIRouter()

DB_PATH = Path("visitors.db")

def init_db():
    with sqlite3.connect(DB_PATH) as conn:
        conn.execute("CREATE TABLE IF NOT EXISTS stats (id INTEGER PRIMARY KEY, count INTEGER)")
        cur = conn.execute("SELECT count FROM stats WHERE id = 1")
        if cur.fetchone() is None:
            conn.execute("INSERT INTO stats (id, count) VALUES (1, 100)")  # 100 से शुरुआत (या 0 रखें)
        conn.commit()

init_db()

@router.post("/visit")
def record_visit():
    with sqlite3.connect(DB_PATH) as conn:
        conn.execute("UPDATE stats SET count = count + 1 WHERE id = 1")
        conn.commit()
        cur = conn.execute("SELECT count FROM stats WHERE id = 1")
        total = cur.fetchone()[0]
    return {"total_visitors": total}

@router.get("/count")
def get_visit_count():
    with sqlite3.connect(DB_PATH) as conn:
        cur = conn.execute("SELECT count FROM stats WHERE id = 1")
        total = cur.fetchone()[0]
    return {"total_visitors": total}