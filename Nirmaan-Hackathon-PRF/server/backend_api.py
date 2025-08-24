import requests
from flask import Flask, request, jsonify
from flask_cors import CORS

# --- API Interaction Class ---
class PiramalFinanceAPI:
    """
    A class to interact with the Piramal Finance collection APIs.
    """
    def __init__(self, api_key, auth_token=''):
        """
        Initializes the API client.

        Args:
            api_key (str): The 'x-code' required for API authentication.
            auth_token (str): The Bearer token for loan summary endpoint.
        """
        self.base_url_cases = 'https://dev1.piramalfinance.com/collection-central/api/v1/cases'
        self.base_url_loan_summary = 'https://dev1.piramalfinance.com/api/v1/collections/loans'
        self.api_key = api_key
        self.auth_token = auth_token

    def get_cases_for_user(self, user_id, page=0, size=100):
        """
        Fetches all cases assigned to a specific user.

        Args:
            user_id (str): The ID of the user whose cases are to be fetched.
            page (int): The page number for pagination.
            size (int): The number of cases to fetch per page.

        Returns:
            dict: The JSON response from the API containing case data.
        """
        payload = {
            "currentUserId": user_id,
            "caseListType": "ALL",
            "sortKey": "CURRENT_BUCKET_DESC",
            "page": page,
            "size": size
        }
        headers = {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'x-code': self.api_key
        }
        print(f"Fetching cases for user: {user_id}")
        response = requests.post(self.base_url_cases, json=payload, headers=headers)
        response.raise_for_status()  # Raises an exception for bad status codes
        return response.json()

    def get_loan_summary(self, loan_number):
        """
        Fetches the summary for a specific loan number.

        Args:
            loan_number (str): The loan number to get details for.

        Returns:
            dict: The JSON response from the API containing loan summary.
        """
        url = f'{self.base_url_loan_summary}/{loan_number}/summary'
        headers = {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'x-code': self.api_key,
            'Authorization': f'Bearer {self.auth_token}',
            'X-Frame-Options': 'DENY'
        }
        print(f"Fetching summary for loan: {loan_number}")
        # The second cURL command uses an empty data payload, so we send an empty json dict
        response = requests.get(url, headers=headers, json={})
        response.raise_for_status()
        print(response.json())
        return response.json()

    def extract_present_addresses_for_user(self, user_id):
        """
        Orchestrates the process of fetching cases and then extracting the
        present address from each associated loan summary.

        Args:
            user_id (str): The user ID to process.

        Returns:
            list: A list of present addresses associated with the user's cases.
        """
        try:
            cases_data = self.get_cases_for_user(user_id)
            # Safely navigate the JSON structure
            loans = cases_data.get('data', {}).get('cases', [])
            if not loans:
                print("No cases found for this user.")
                return []

            addresses = []
            for loan in loans:
                loan_number = loan.get('loanNumber')
                if not loan_number:
                    continue
                
                try:
                    loan_summary = self.get_loan_summary(loan_number)
                    customer_detail = loan_summary.get('customerDetail', {})
                    present_address = customer_detail.get('presentAddress')
                    if present_address:
                        addresses.append(present_address)
                    else:
                        print(f"No present address found for loan: {loan_number}")
                except requests.exceptions.HTTPError as e:
                    print(f"Could not fetch summary for loan {loan_number}: {e}")
            
            return addresses
        except requests.exceptions.HTTPError as e:
            print(f"An error occurred while fetching cases: {e}")
            return []
        except Exception as e:
            print(f"An unexpected error occurred: {e}")
            return []


# --- Flask Web Application ---
app = Flask(__name__)

CORS(app) 

# IMPORTANT: Replace these with your actual credentials
# The API key is from your cURL command. The Auth Token is also from the second command
# and may need to be refreshed periodically.
API_KEY = "48cN4cvgPQrBkUW4WkmJ"
# This Bearer token is an example and will expire. You must provide a valid one.
AUTH_TOKEN = "eyJhbGciOiJSU0EtT0FFUC0yNTYiLCJlbmMiOiJBMjU2R0NNIn0.qcmeQYauZgEoyI5iOuAPzLvlPtu0YXdn1G2_VhYIV9utTCkPiY8Z1vHNkrE6456UWFdZeDkT9F9jYI2HrKQLrbEdfSbzw5jVJFsGNYQpyaKViw2Qj8htja_4IRLnO2c_EHoDN0xfc--Z3sq9DqrXKuTVNzfCgrQH72rZvQ4Qj6Pjp9h2XNFWuvw_xMfBs-Q6uxrBgFXZPOPtm7QdNx2XND0Y3ImMuOQToW95X4PJ0Ob0vgVlsnJskHQsRzP1y5hpnIZ-cmXu_D76REC37h_xb1m7q7dVgneWLXQW-erBRTvxc8rejWON-SQsGSJlXCFbuO-SHHbEcvF71du2RRsSq3KIDWHFQzlW9x_WiS-n1qxm0LlPwe2r2of2v6RJPFgYPDofGAuZ2qFRy-9daSxCpw1YT8aMLfqccsmY1a46YVA8_1QmXhKRebiDnflXU7ypoXlHAFYjJuCp3rGJDkknHzBkC7TelfuSyl5lU8k5qgGiNjUNMFI0f_NPqnctffp2ZynL9dw8XevpUsofyoNlcpHWQknlPo1cZorJpN9Vqcl0w1ldcw0DcX1omf6fJdtzrKTkL7p2uaN4SaOvF_9FGbdDzdGj2s4ZL56AxjXImXMd7YiAC7Ps8zQpAOh8pisDxj-ANMfgSYKnQHa23JSRfEHXe8XFhFcCzr5A1fgCPaY.2oUae6k_TDM2obg5.kBn0gn4T8gDh9VQfK-LttVUZ6ubjMT3yyJWSFasm4BPDLYDimdexYgadwYL8jnB-sIzfPEvGUV5cBOtVzUGZ597f62UihmuUajuEiUYeqjsoCdVk-62dQRGMIxZWzczuIWdIa1zxkzL8ximo5uzxU2De6vF7SNEbFE86X90eE9se_dM_nSjql-jspweeG-ISYk_LdA54HMiiVma294ATpBLohK1B0lIm2VPpjJbpai2DU4cbw2vaIcQNVXAm5nt92ri1VYr7aw5bZNEoHCmRh2MxuN9mItHKnzgiHHE8h6MU_ly5BYHrJixNx7P5AlGHCnSkHMvF2DKsUplMXX_RtkFVh_U5j2NE3cvQFdgv-0iQIb6PMsV1hBoEx7SvihOZRGcGX7DDP-qj_j-51e8Q8r8w_6wZpNOphQs4rx39P4IdPr-U3Lkf3qGspeMxuzTcnl0DEiAjp0nu1lWA73XfZVGywKnlfx-bIcYcIfVk5BjZwvrITriS0bV6xQ.h3StQ-SNTUdmB8Z5_UOhjg" 

@app.route('/get-addresses/<string:user_id>', methods=['GET'])
def get_addresses(user_id):
    """
    API endpoint to get a list of present addresses for a given userId.
    """
    if not AUTH_TOKEN or AUTH_TOKEN == "YOUR_BEARER_TOKEN_HERE":
        return jsonify({"error": "Authentication token not configured."}), 500

    api = PiramalFinanceAPI(api_key=API_KEY, auth_token=AUTH_TOKEN)
    addresses = api.extract_present_addresses_for_user(user_id)
    
    if not addresses:
        return jsonify({"userId": user_id, "message": "No addresses found or an error occurred."}), 404
        
    return jsonify({"userId": user_id, "presentAddresses": addresses})

if __name__ == '__main__':
    # To run this Flask app:
    # 1. Make sure Flask is installed (`pip install Flask`).
    # 2. Save the code as a Python file (e.g., `app.py`).
    # 3. Run from your terminal: `python app.py`
    # 4. Access the endpoint in your browser or API client, e.g., http://127.0.0.1:5000/get-addresses/67f4bca7a71de72958556ee6
    app.run(debug=True)
