import requests

endpoints = [
    'http://127.0.0.1:8080/',
    'http://127.0.0.1:8080/categories',
    'http://127.0.0.1:8080/how-it-works',
    'http://127.0.0.1:8080/trust',
    'http://127.0.0.1:8080/login',
    'http://127.0.0.1:8080/register',
    # 'http://127.0.0.1:8080/product/91' # Need a valid ID, I know 91 exits from previous turn
    'http://127.0.0.1:8000/api/listings/', # Backend API check
    'http://127.0.0.1:8000/api/categories/', # Backend API check
]

print("Starting HTTP Audit...")
for url in endpoints:
    try:
        resp = requests.get(url, timeout=5)
        print(f"[{resp.status_code}] {url}")
    except Exception as e:
        print(f"[FAIL] {url} - {e}")
