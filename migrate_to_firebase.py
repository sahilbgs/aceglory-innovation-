import sqlite3
import firebase_admin
from firebase_admin import credentials, firestore
import json

# Firebase Config
SERVICE_ACCOUNT_FILE = "aceglory-innovasion-firebase-adminsdk-fbsvc-96e626ddb2.json"
SQLITE_DB = "aceglory_data.db"

def migrate():
    # 1. Initialize Firebase
    try:
        cred = credentials.Certificate(SERVICE_ACCOUNT_FILE)
        firebase_admin.initialize_app(cred)
        db = firestore.client()
        print("[INFO] Firebase initialized.")
    except Exception as e:
        print(f"[ERROR] Firebase init failed: {e}")
        return

    # 2. Connect to SQLite
    try:
        conn = sqlite3.connect(SQLITE_DB)
        conn.row_factory = sqlite3.Row
        cursor = conn.cursor()
        print(f"[INFO] Connected to SQLite: {SQLITE_DB}")
    except Exception as e:
        print(f"[ERROR] SQLite connect failed: {e}")
        return

    tables = ['contacts', 'careers', 'admins']

    for table in tables:
        print(f"[PROCESS] Migrating table: {table}...")
        try:
            # Check if table exists
            cursor.execute(f"SELECT name FROM sqlite_master WHERE type='table' AND name='{table}'")
            if not cursor.fetchone():
                print(f"[WARN] Table {table} does not exist in SQLite. Skipping.")
                continue

            rows = cursor.execute(f"SELECT * FROM {table}").fetchall()
            print(f"[DATA] Found {len(rows)} rows in {table}.")

            count = 0
            for row in rows:
                data = dict(row)
                
                # Firestore document ID (optional, generate one if none provided)
                doc_id = str(data.get('id')) if 'id' in data else None
                
                # Clean data for Firestore (remove 'id' from data if used as doc_id)
                if 'id' in data:
                    del data['id']

                # Upload to Firestore
                if doc_id:
                    db.collection(table).document(doc_id).set(data)
                else:
                    db.collection(table).add(data)
                
                count += 1
            
            print(f"[SUCCESS] Migrated {count} records to collection '{table}'.")

        except Exception as e:
            print(f"[ERROR] Failed to migrate {table}: {e}")

    conn.close()
    print("\n[DONE] Migration task complete!")

if __name__ == "__main__":
    migrate()
