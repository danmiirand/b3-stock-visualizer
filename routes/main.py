from flask import Blueprint, render_template, request, jsonify
from services.brapi_client import BrapiClient

main_bp = Blueprint('main', __name__)

@main_bp.route('/')
def index():
    search_query = request.args.get('search', '')
    # Default list or search
    data = BrapiClient.get_quote_list(search=search_query)
    stocks = data.get('stocks', []) if data else []
    
    # Fetch market indices
    indices_data = BrapiClient.get_market_indices()
    indices = indices_data.get('results', []) if indices_data else []
    
    return render_template('index.html', stocks=stocks, search=search_query, indices=indices)

@main_bp.route('/details/<ticker>')
def details(ticker):
    data = BrapiClient.get_ticker_details(ticker)
    stock = data.get('results', [{}])[0] if data and 'results' in data else None
    return render_template('details.html', stock=stock)

@main_bp.route('/api/update')
def api_update():
    # Helper for AJAX updates if needed
    search_query = request.args.get('search', '')
    data = BrapiClient.get_quote_list(search=search_query)
    return jsonify(data)

@main_bp.route('/api/history/<ticker>')
def api_history(ticker):
    data = BrapiClient.get_ticker_details(ticker)
    if data and 'results' in data and len(data['results']) > 0:
        result = data['results'][0]
        history = result.get('historicalDataPrice', [])
        # Format for Chart.js: { date: timestamp, price: close }
        formatted_history = [{'date': item['date'], 'price': item['close']} for item in history]
        return jsonify({'symbol': result['symbol'], 'history': formatted_history})
    return jsonify({'error': 'Data not found'}), 404
