from flask import Blueprint, request, jsonify
from flask_jwt_extended import (
    create_access_token,
    jwt_required,
    get_jwt_identity,
)

from app.models.user import User
from app import db
from app.services.auth_service import hash_password, verify_password

auth_bp = Blueprint("auth", __name__, url_prefix="/api/auth")

@auth_bp.route("/register", methods=["POST"])
def register():
    data = request.get_json()
    
    if not data:
        return jsonify({"message": "Request body is required"}), 400
    
    full_name = data.get("full_name", "").strip()
    email = data.get("email", "").strip().lower()
    password = data.get("password", "")
    
    if not full_name or not email or not password:
        return jsonify({
            "message": "Full name, email, and password are required"
        }), 400
        
    if len(password) < 8:
        return jsonify({
            "message": "Password must be at least 8 characters long"
        }), 400
        
    existing_user = User.query.filter_by(email=email).first()
    
    if existing_user:
        return jsonify({"message": "Email is already registered"}), 409
    
    user = User(
        full_name=full_name,
        email=email,
        password_hash=hash_password(password),
    )
    
    db.session.add(user)
    db.session.commit()
    
    return jsonify({
        "message": "Account created successfully",
        "user": {
            "id": user.id,
            "full_name": user.full_name,
            "email": user.email,
        },
    }), 201

@auth_bp.route("/login", methods=["POST"])
def login():
    data = request.get_json()
    
    if not data:
        return jsonify({"message": "Request body is required"}), 400
    
    email = data.get("email", "").strip().lower()
    password = data.get("password", "")
    
    if not email or not password:
        return jsonify({
            "message": "Email and password are required"
        }), 400
        
    user = User.query.filter_by(email=email).first()
    
    if not user or not verify_password(password, user.password_hash):
        return jsonify({"message": "Invalid email or password"}), 401
    
    access_token = create_access_token(identity=str(user.id))
    
    return jsonify({
        "message": "Login successful",
        "access_token": access_token,
        "user": {
            "id": user.id,
            "full_name": user.full_name,
            "email": user.email,
        },
    }), 200

@auth_bp.route("/me", methods=["GET"])
@jwt_required()
def get_current_user():
    user_id = get_jwt_identity()
    
    user = db.session.get(User, int(user_id))
    
    if not user:
        return jsonify({"message": "User not found"}), 404
    
    return jsonify({
        "user": {
            "id": user.id,
            "full_name": user.full_name,
            "email": user.email,
        }
    }), 200
    