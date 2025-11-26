import requests
from flask import current_app

class BrapiClient:
    BASE_URL = "https://brapi.dev/api"

    @staticmethod
    def get_quote_list(tickers=None, search=None):
        """
        Fetches quote list. 
        If tickers is provided (comma separated string), fetches specific tickers.
        If search is provided, searches for tickers.
        """
        endpoint = f"{BrapiClient.BASE_URL}/quote/list"
        params = {
            'token': current_app.config['BRAPI_API_KEY']
        }
        
        if tickers:
            # Brapi /quote/list doesn't support tickers param directly in the same way as /quote/{tickers}
            # But for list view, we might want to use /quote/list for discovery or /quote/{tickers} for specific
            # Let's use /quote/list for the home page list
            pass
        
        if search:
            params['search'] = search

        try:
            response = requests.get(endpoint, params=params)
            response.raise_for_status()
            return response.json()
        except requests.RequestException as e:
            print(f"Error fetching data from Brapi: {e}")
            return None

    @staticmethod
    def get_ticker_details(ticker):
        """
        Fetches detailed info for a specific ticker, including history.
        """
        endpoint = f"{BrapiClient.BASE_URL}/quote/{ticker}"
        params = {
            'token': current_app.config['BRAPI_API_KEY'],
            'range': '1mo', # 1 month history
            'interval': '1d', # 1 day interval
            'fundamental': 'true', # Include fundamental data
            'dividends': 'true' # Include dividends
        }

        try:
            response = requests.get(endpoint, params=params)
            response.raise_for_status()
            return response.json()
        except requests.RequestException as e:
            print(f"Error fetching details for {ticker}: {e}")
            return None

    @staticmethod
    def get_market_indices():
        """
        Fetches data for major indices (Ibovespa, Dollar, Bitcoin).
        """
        tickers = "^BVSP,USDBRL,BTC-USD"
        endpoint = f"{BrapiClient.BASE_URL}/quote/{tickers}"
        params = {
            'token': current_app.config['BRAPI_API_KEY'],
        }

        try:
            response = requests.get(endpoint, params=params)
            response.raise_for_status()
            return response.json()
        except requests.RequestException as e:
            print(f"Error fetching market indices: {e}")
            return None
