import requests
import json

url = "http://localhost:8000/api/auth/register/"
payload = {
    "username": "zulaikha_test_debug",
    "email": "zulaikha_debug@gmail.com",
    "password": "password123",
    "role": "RENTER"
}

try:
    print(f"Sending to {url}...")
    response = requests.post(url, json=payload)
    print(f"Status Code: {response.status_code}")
    print("Response Body:")
    print(response.text)
except Exception as e:
    print(e)
