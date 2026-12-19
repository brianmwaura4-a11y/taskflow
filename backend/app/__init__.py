from flask import Flask
from flask_sqlalchemy import SQLAlchemy
from flask_migrate import Migrate
from flask_jwt_extended import JWTManager
from flask_cors import CORS
from config import Config

db = SQLAlchemy()
migrate = Migrate()
jwt = JWTManager()

from app.models.user import User
from app.models.task import Task

def create_app():
    app = Flask(__name__)
    app.config.from_object(Config)
    CORS(app, resources={r"/api/*": {"origins": "http://localhost:5173"}})
    
    db.init_app(app)
    migrate.init_app(app, db)
    jwt.init_app(app)
    
    @app.route("/")
    def home():
        return {
            "message": "Welcome to TaskFlow API",
            "status": "success",
        }
        
    return app
