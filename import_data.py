import firebase_admin
from firebase_admin import credentials, firestore

# Initialize Firebase
SERVICE_ACCOUNT_FILE = "aceglory-innovasion-firebase-adminsdk-fbsvc-96e626ddb2.json"
cred = credentials.Certificate(SERVICE_ACCOUNT_FILE)
firebase_admin.initialize_app(cred)
db = firestore.client()

def import_manual_data():
    # 1. Contacts (Inquiries)
    contacts = [
        {
            "name": "Jennifer",
            "phone": "9347323949",
            "service": "Android & IOS Development",
            "message": "We are selling verified and filtered mobile app project leads for your conversion along with arranging meetings with the leads and a conversion support. All leads will have budget above $25K usd to $300K usd. Kindly send an email to share a few leads for free as a demo for your reference.",
            "date": "2026-02-21 12:00:00"
        }
    ]

    for item in contacts:
        db.collection('contacts').add(item)
        print(f"Added Inquiry: {item['name']}")

    # 2. Careers (Jobs & Internships)
    careers = [
        {
            "name": "Sweksha Datta",
            "date": "2026-02-11 12:00:00",
            "position": "Business Development Executive",
            "experience": "3rd year BE student",
            "phone": "9205350811",
            "email": "swekshadatta2004@gmail.com",
            "portfolio_link": "#"
        },
        {
            "name": "AKASH KUMAR",
            "date": "2026-01-03 12:00:00",
            "position": "Internship - Free (15 Days)",
            "experience": "Fresher",
            "phone": "9565043035",
            "email": "akashkumar956504@gmail.com",
            "portfolio_link": "#"
        },
        {
            "name": "Thakor Sahil Rameshji",
            "date": "2025-12-31 12:00:00",
            "position": "Internship - Paid (3 Months)",
            "experience": "Studen",
            "phone": "8849896384",
            "email": "hackersahil038@gmail.com",
            "portfolio_link": "#"
        },
        {
            "name": "Thakor Sahil Rameshji",
            "date": "2025-12-30 12:00:00",
            "position": "Internship - Free Remote",
            "experience": "4 sem",
            "phone": "8849896384",
            "email": "hackersahil038@gmail.com",
            "portfolio_link": "#"
        }
    ]

    for item in careers:
        db.collection('careers').add(item)
        print(f"Added Career application: {item['name']}")

if __name__ == "__main__":
    import_manual_data()
    print("Manual data import complete!")
