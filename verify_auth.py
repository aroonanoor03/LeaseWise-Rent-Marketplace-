import requests
import time

BASE_URL = "http://localhost:8000/api/auth"

def test_register():
    print("Testing Registration...")
    username = f"audit_user_{int(time.time())}"
    payload = {
        "username": username,
        "email": f"{username}@example.com",
        "password": "testpassword123",
        "name": "Audit User"
    }
    
    try:
        resp = requests.post(f"{BASE_URL}/register/", json=payload)
        if resp.status_code == 201:
            print(f"[SUCCESS] Registered {username}")
            return True, username
        elif resp.status_code == 400:
            print(f"[FAIL] Registration failed: {resp.text}")
        else:
            print(f"[FAIL] Unexpected status {resp.status_code}: {resp.text}")
    except Exception as e:
        print(f"[ERROR] {e}")
    return False, None

def test_login(username):
    if not username:
        print("Skipping login test (no username)")
        return

    print(f"Testing Login for {username}...")
    payload = {
        "username": username,
        "password": "testpassword123"
    }
    
    try:
        resp = requests.post(f"{BASE_URL}/login/", json=payload)
        if resp.status_code == 200:
            print(f"[SUCCESS] Login successful. Access Token received.")
        else:
            print(f"[FAIL] Login failed: {resp.text}")
    except Exception as e:
        print(f"[ERROR] {e}")

success, user = test_register()
if success:
    test_login(user)
