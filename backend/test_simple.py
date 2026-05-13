"""
Simple test server - Similar to Flask example
Run with: python test_simple.py
"""

from fastapi import FastAPI
import uvicorn

app = FastAPI()

@app.get('/')
def hello_world():
    return {
        'message': 'Hello, World!',
        'platform': 'Afghan Digital Citizen Platform',
        'status': 'running'
    }

@app.get('/test')
def test_endpoint():
    return {
        'test': 'success',
        'framework': 'FastAPI',
        'note': 'This is faster and better than Flask!'
    }

if __name__ == '__main__':
    uvicorn.run(
        app,
        host='127.0.0.1',
        port=5000,
        log_level='info'
    )
