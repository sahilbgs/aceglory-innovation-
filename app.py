from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
import datetime
import firebase_admin
from firebase_admin import credentials, firestore, messaging
import os

app = Flask(__name__)
# CORS enabled so your Netlify site can talk to this server
CORS(app)

# 1. Initialize Firebase
import json
import os

# Get the absolute path of the directory containing app.py
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
SERVICE_ACCOUNT_FILE = os.path.join(BASE_DIR, "aceglory-innovasion-firebase-adminsdk-fbsvc-96e626ddb2.json")

db = None
try:
    if os.path.exists(SERVICE_ACCOUNT_FILE):
        cred = credentials.Certificate(SERVICE_ACCOUNT_FILE)
    else:
        # On deployment (Render, Heroku, etc.), the JSON file might be missing.
        # So we load credentials from an Environment Variable instead.
        firebase_env = os.environ.get("FIREBASE_CREDENTIALS")
        if firebase_env:
            cred_dict = json.loads(firebase_env)
            cred = credentials.Certificate(cred_dict)
        else:
            raise Exception("Firebase credentials not found (JSON file missing and FIREBASE_CREDENTIALS env var is empty).")

    firebase_admin.initialize_app(cred)
    db = firestore.client()
    print("[INFO] Firebase & Firestore initialized.")
except Exception as e:
    print(f"[ERROR] Firebase initialization failed: {e}")

def send_push_notification(title, body):
    try:
        topic = "admin_notifications"
        message = messaging.Message(
            notification=messaging.Notification(
                title=title,
                body=body,
            ),
            topic=topic,
            android=messaging.AndroidConfig(
                priority='high',
                notification=messaging.AndroidNotification(
                    sound='default',
                    channel_id='aceglory_admin_channel',
                ),
            ),
        )
        response = messaging.send(message)
        print("[INFO] FCM Notification sent:", response)
    except Exception as e:
        print(f"[ERROR] FCM Notification failed: {e}")

@app.route('/')
def home():
    return "AceGlory Backend (Firebase) is Running! <br><br> <a href='/admin'>Go to Admin Panel</a> <br> <a href='/view'>Go to Database Viewer</a>"

@app.route('/admin')
def serve_admin():
    return send_from_directory('.', 'admin.html')

@app.route('/view')
def serve_viewer():
    return send_from_directory('.', 'database-viewer.html')


# --- Site Reach Tracking Logic ---
@app.route('/api/track-visit', methods=['POST'])
def track_visit():
    if db is None: return jsonify({"status": "error"}), 500
    try:
        reach_ref = db.collection('stats').document('site_reach')
        doc = reach_ref.get()
        if doc.exists:
            reach_ref.update({'count': firestore.Increment(1)})
        else:
            reach_ref.set({'count': 1})
        return jsonify({"status": "success"})
    except Exception as e:
        return jsonify({"status": "error", "message": str(e)}), 500

@app.route('/api/site-reach', methods=['GET'])
def get_site_reach():
    if db is None: return jsonify({"count": 0})
    try:
        doc = db.collection('stats').document('site_reach').get()
        return jsonify({"count": doc.to_dict().get('count', 0) if doc.exists else 0})
    except:
        return jsonify({"count": 0})

# 1. Handle Contact Form
@app.route('/api/contact', methods=['POST'])
def submit_contact():
    if db is None:
        return jsonify({"status": "error", "message": "Database not initialized. Missing Firebase credentials."}), 500
    try:
        data = request.json
        inquiry = {
            'name': data.get('name'),
            'email': data.get('email'),
            'phone': data.get('phone'),
            'service': data.get('service'),
            'message': data.get('message'),
            'date': datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S")
        }
        db.collection('contacts').add(inquiry)
        
        # Safe message slicing for notifications
        msg = inquiry['message'] or ""
        msg_slice = (msg[:50] + "...") if len(msg) > 50 else msg
        send_push_notification(
            f"New Inquiry: {inquiry['name'] or 'Anonymous'}", 
            f"{inquiry['service'] or 'General Inquiry'}: {msg_slice or 'No message provided.'}"
        )
        return jsonify({"status": "success", "message": "Inquiry received successfully!"})
    except Exception as e:
        return jsonify({"status": "error", "message": str(e)}), 500

# 2. Handle Career Form
@app.route('/api/career', methods=['POST'])
def submit_career():
    if db is None:
        return jsonify({"status": "error", "message": "Database not initialized. Missing Firebase credentials."}), 500
    try:
        data = request.json
        application = {
            'name': data.get('name'),
            'email': data.get('email'),
            'phone': data.get('phone'),
            'position': data.get('position'),
            'experience': data.get('experience'),
            'portfolio_link': data.get('portfolio_link'),
            'date': datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S")
        }
        db.collection('careers').add(application)
        
        # Safe string checking for position
        pos = application['position'] or ""
        type_str = "Internship" if "intern" in pos.lower() else "Job"
        send_push_notification(
            f"New {type_str} Application", 
            f"{application['name'] or 'Anonymous'} applied for {pos or 'Unknown'}"
        )
        return jsonify({"status": "success", "message": "Application submitted successfully!"})
    except Exception as e:
        return jsonify({"status": "error", "message": str(e)}), 500


# 4. Admin Data Fetch
@app.route('/api/admin/data', methods=['GET'])
def get_admin_data():
    if db is None:
        return jsonify({"status": "error", "message": "Database not initialized. Missing Firebase credentials."}), 500
    try:
        # Fetch all contacts (exclude soft deleted)
        contacts_ref = db.collection('contacts').order_by('date', direction=firestore.Query.DESCENDING).stream()
        contacts = [doc.to_dict() for doc in contacts_ref if doc.to_dict().get('deleted') is not True]
        
        # Fetch all careers (exclude soft deleted)
        careers_ref = db.collection('careers').order_by('date', direction=firestore.Query.DESCENDING).stream()
        careers = [doc.to_dict() for doc in careers_ref if doc.to_dict().get('deleted') is not True]
        
        # Fetch all admins
        admins_ref = db.collection('admins').stream()
        admins = [doc.to_dict() for doc in admins_ref]
        
        # Fetch Site Reach
        reach_doc = db.collection('stats').document('site_reach').get()
        site_reach = reach_doc.to_dict().get('count', 0) if reach_doc.exists else 0
        
        return jsonify({
            "contacts": contacts,
            "careers": careers,
            "admins": admins,
            "site_reach": site_reach
        })
    except Exception as e:
        return jsonify({"status": "error", "message": str(e)}), 500

# 4. Handle Login
@app.route('/api/login', methods=['POST'])
def login():
    if db is None:
        return jsonify({"status": "error", "message": "Database not initialized. Missing Firebase credentials."}), 500
    try:
        data = request.json
        username = data.get('username')
        password = data.get('password')
        
        admin_ref = db.collection('admins').where('username', '==', username).where('password', '==', password).limit(1).stream()
        admin = list(admin_ref)
        
        if admin:
            return jsonify({"status": "success", "message": "Login successful!"})
        else:
            return jsonify({"status": "error", "message": "Invalid credentials!"}), 401
    except Exception as e:
        return jsonify({"status": "error", "message": str(e)}), 500

# 5. Add Admin
@app.route('/api/admin/add', methods=['POST'])
def add_admin():
    if db is None:
        return jsonify({"status": "error", "message": "Database not initialized. Missing Firebase credentials."}), 500
    try:
        data = request.json
        username = data.get('username')
        password = data.get('password')

        if not username or not password:
            return jsonify({"status": "error", "message": "Username and password are required!"}), 400

        # Check if username exists
        existing = db.collection('admins').where('username', '==', username).limit(1).get()
        if existing:
            return jsonify({"status": "error", "message": "Username already exists!"}), 400

        db.collection('admins').add({
            'username': username,
            'password': password
        })
        return jsonify({"status": "success", "message": "Admin added successfully!"})
    except Exception as e:
        return jsonify({"status": "error", "message": str(e)}), 500

# 6. Delete Admin
@app.route('/api/admin/delete', methods=['POST'])
def delete_admin():
    if db is None:
        return jsonify({"status": "error", "message": "Database not initialized. Missing Firebase credentials."}), 500
    try:
        data = request.json
        username = data.get('username')
        if not username:
            return jsonify({"status": "error", "message": "Username is required!"}), 400
        
        if username == 'admin':
            return jsonify({"status": "error", "message": "Cannot delete the primary admin!"}), 403

        admins = db.collection('admins').where('username', '==', username).get()
        for doc in admins:
            doc.reference.delete()
            
        return jsonify({"status": "success", "message": "Admin deleted successfully!"})
    except Exception as e:
        return jsonify({"status": "error", "message": str(e)}), 500

# 7. Change Password
@app.route('/api/admin/change-password', methods=['POST'])
def change_password():
    if db is None:
        return jsonify({"status": "error", "message": "Database not initialized. Missing Firebase credentials."}), 500
    try:
        data = request.json
        username = data.get('username')
        old_password = data.get('old_password')
        new_password = data.get('new_password')
        
        admin_ref = db.collection('admins').where('username', '==', username).where('password', '==', old_password).limit(1).get()
        
        if admin_ref:
            admin_ref[0].reference.update({'password': new_password})
            return jsonify({"status": "success", "message": "Password changed successfully!"})
        else:
            return jsonify({"status": "error", "message": "Incorrect old password!"}), 401
    except Exception as e:
        return jsonify({"status": "error", "message": str(e)}), 500

if __name__ == '__main__':
    app.run(debug=True, port=5000)