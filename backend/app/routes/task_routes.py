from datetime import date

from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity

from app import db
from app.models.task import Task


task_bp = Blueprint("tasks", __name__, url_prefix="/api/tasks")

@task_bp.route("", methods=["GET"])
@jwt_required()
def get_tasks():
    user_id = int(get_jwt_identity())
    
    tasks = (
        Task.query
        .filter_by(user_id=user_id)
        .order_by(Task.created_at.desc())
        .all()
    )
    
    return jsonify({
        "tasks": [
            {
                "id": task.id,
                "title": task.title,
                "description": task.description,
                "priority": task.priority,
                "category": task.category,
                "completed": task.completed,
                "important": task.important,
                "due_date": task.due_date.isoformat() if task.due_date else None,
                "created_at": task.created_at.isoformat(),
            }
            for task in tasks
        ]
    }), 200
    
@task_bp.route("", methods=["POST"])
@jwt_required()
def create_task():
    data = request.get_json()
    
    if not data:
        return jsonify({"message": "Request body is required"}), 400
    
    title = data.get("title", "").strip()
    
    if not title:
        return jsonify({"message": "Task title is required"}), 400
    
    user_id = int(get_jwt_identity())
    
    task = Task(
        title=title,
        description=data.get("description"),
        priority=data.get("priority", "Medium"),
        category=data.get("category", "Other"),
        due_date=date.fromisoformat(data["due_date"]) if data.get("due_date") else None,
        user_id=user_id,
    )
    
    db.session.add(task)
    db.session.commit()
    
    return jsonify({
        "message": "Task created successfully",
        "task": {
            "id": task.id,
            "title": task.title,
            "description": task.description,
            "priority": task.priority,
            "category": task.category,
            "completed": task.completed,
            "important": task.important,
            "due_date": task.due_date.isoformat() if task.due_date else None,
            "created_at": task.created_at.isoformat(),
        },
    }), 201

@task_bp.route("/<int:task_id>", methods=["GET"])
@jwt_required()
def get_task(task_id):
    user_id = int(get_jwt_identity())
    
    task = Task.query.filter_by(
        id=task_id,
        user_id=user_id,
    ).first()
    
    if not task:
        return jsonify({"message": "Task not found"}), 404
    
    return jsonify({
        "task": {
            "id": task.id,
            "title": task.title,
            "description": task.description,
            "priority": task.priority,
            "category": task.category,
            "completed": task.completed,
            "important": task.important,
            "due_date": task.due_date.isoformat() if task.due_date else None,
            "created_at": task.created_at.isoformat(),
        }
    }), 200

@task_bp.route("/<int:task_id>", methods=["PUT"])
@jwt_required()
def update_task(task_id):
    data = request.get_json()
    
    if not data:
        return jsonify({"message": "Request body is required"}), 400
    
    user_id = int(get_jwt_identity())
    
    task = Task.query.filter_by(
        id=task_id,
        user_id=user_id,
    ).first()
    
    if not task:
        return jsonify({"message": "Task not found"}), 404
    
    if "title" in data:
        title = data["title"]
        
        if not isinstance(title, str) or not title.strip():
            return jsonify({"message": "Task title cannot be empty"}), 400
        
        task.title = title.strip()
        
    if "description" in data:
        task.description = data["description"]
        
    if "priority" in data:
        task.priority = data["priority"]
        
    if "category" in data:
        task.category = data["category"]
        
    if "completed" in data:
        task.completed = data["completed"]
        
    if "important" in data:
        task.important = data["important"]
        
    if "due_date" in data:
        try:
            task.due_date = (
                date.fromisoformat(data["due_date"])
                if data["due_date"]
                else None
            )
        except (ValueError, TypeError):
            return jsonify({"message": "Invalid due date format"}), 400
        
    db.session.commit()
    
    return jsonify({
        "message": "Task updated successfully",
        "task": {
            "id": task.id,
            "title": task.title,
            "description": task.description,
            "priority": task.priority,
            "category": task.category,
            "completed": task.completed,
            "important": task.important,
            "due_date": task.due_date.isoformat() if task.due_date else None,
            "created_at": task.created_at.isoformat(),
        },
    }), 200

@task_bp.route("/<int:task_id>", methods=["DELETE"])
@jwt_required()
def delete_task(task_id):
    user_id = int(get_jwt_identity())
    
    task = Task.query.filter_by(
        id=task_id,
        user_id=user_id,
    ).first()
    
    if not task:
        return jsonify({"message": "Task not found"}), 404
    
    db.session.delete(task)
    db.session.commit()
    
    return jsonify({
        "message": "Task deleted successfully"
    }), 200
