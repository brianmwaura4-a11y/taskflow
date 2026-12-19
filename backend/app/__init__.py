from flask import Flask
from config import Config

def create_app():
    app = Flask(__name__)
    app.config.from_object(Config)
    
    @app.route("/")
    def home():
        return {
            "message": "Welcome to TaskFlow API",
            "status": "success",
        }
        
    return app
