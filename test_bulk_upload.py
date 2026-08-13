import requests

url = "http://127.0.0.1:8000/api/leads/bulk-upload/"

file_path = "bulk_leads.csv"

with open(file_path, "rb") as file:
    response = requests.post(
        url,
        files={"file": file}
    )

print("Status Code:", response.status_code)
print("Response:", response.json())