from datetime import date

from flask import Blueprint, request, jsonify
from sqlalchemy import func, case
from flask_jwt_extended import jwt_required, get_jwt_identity

from app import db
from app.models.task import Task


task_bp = Blueprint("tasks", __name__, url_prefix="/api/tasks")

ALLOWED_PRIORITIES = {"Low", "Medium", "High"}

ALLOWED_CATEGORIES = {"Work", "Personal", "Study", "Other"}

@task_bp.route("", methods=["GET"])
@jwt_required()
def get_tasks():
    user_id = int(get_jwt_identity())
    
    query = Task.query.filter_by(user_id=user_id)
    
    status = request.args.get("status")
    
    if status == "completed":
        query = query.filter_by(completed=True)
    elif status == "pending":
        query = query.filter_by(completed=False)
    elif status:
        return jsonify({"message": "Invalid task status"}), 400
    
    priority = request.args.get("priority")
    
    if priority is not None:
        if priority not in ALLOWED_PRIORITIES:
            return jsonify({"message": "Invalid task priority"}), 400
        
        query = query.filter_by(priority=priority)
        
    category = request.args.get("category")
    
    if category is not None:
        if category not in ALLOWED_CATEGORIES:
            return jsonify({"message": "Invalid task category"}), 400
        
        query = query.filter_by(category=category)
        
    search = request.args.get("search", "").strip()
    
    if search:
        query = query.filter(
            func.lower(Task.title).contains(search.lower())
        )

    sort = request.args.get("sort", "newest")
    
    if sort == "newest":    
        query = query.order_by(Task.created_at.desc())
    elif sort == "oldest":
        query = query.order_by(Task.created_at.asc())
    elif sort == "due_date":
        query = query.order_by(
            Task.due_date.is_(None),
            Task.due_date.asc(),
        )
    elif sort == "priority":
        priority_order = case(
            (Task.priority == "High", 1),
            (Task.priority == "Medium", 2),
            (Task.priority == "Low", 3),
        )
        query = query.order_by(priority_order.asc())
    else:
        return jsonify({"message": "Invalid sort option"}), 400
    
    tasks = query.all()
    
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
    description = data.get("description", "") 
    
    if not title:
        return jsonify({"message": "Task title is required"}), 400
    
    if not isinstance(description, str):
        return jsonify({"message": "Description must be text"}), 400
    
    priority = data.get("priority", "Medium")
    category = data.get("category", "Other")
    
    if not isinstance(priority, str) or priority not in ALLOWED_PRIORITIES:
        return jsonify({"message": "Invalid task priority"}), 400
    
    if not isinstance(category, str) or category not in ALLOWED_CATEGORIES:
        return jsonify({"message": "Invalid task category"}), 400
    
    completed = data.get("completed", False)
    important = data.get("important", False)
    
    if not isinstance(completed, bool):
        return jsonify({"message": "Completed must be a boolean"}), 400
    
    if not isinstance(important, bool):
        return jsonify({"message": "Important must be a boolean"}), 400
    
    due_date_value = data.get("due_date")
    due_date = None
    
    if due_date_value not in (None, ""):
        if not isinstance(due_date_value, str):
            return jsonify({"message": "Invalid due date format"}), 400
        
        try:
            due_date = date.fromisoformat(due_date_value)
        except ValueError:
            return jsonify({"message": "Invalid due date format"}), 400
        
        if due_date.isoformat() != due_date_value:
            return jsonify({"message": "Use YYYY-MM-DD date format"}), 400
    
    user_id = int(get_jwt_identity())
    
    task = Task(
        title=title,
        description=description.strip() or None,
        priority=priority,
        category=category,
        completed=completed,
        important=important,
        due_date=due_date,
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
        description = data["description"]
        
        if not isinstance(description, str):
            return jsonify({"message": "Description must be text"}), 400
        
        task.description = description.strip() or None
        
    if "priority" in data:
        priority = data["priority"]
        
        if not isinstance(priority, str) or priority not in ALLOWED_PRIORITIES:
            return jsonify({"message": "Invalid task priority"}), 400
        
        task.priority = priority
        
    if "category" in data:
        category = data["category"]
        
        if not isinstance(category, str) or category not in ALLOWED_CATEGORIES:
            return jsonify({"message": "Invalid task category"}), 400
        
        task.category = category
        
    if "completed" in data:
        if not isinstance(data["completed"], bool):
            return jsonify({"message": "Completed must be a boolean"}), 400
        
        task.completed = data["completed"]
        
    if "important" in data:
        if not isinstance(data["important"], bool):
            return jsonify({"message": "Important must be a boolean"}), 400
        
        task.important = data["important"]
        
    if "due_date" in data:
        due_date_value = data["due_date"]
        
        if due_date_value in (None, ""):
            task.due_date = None
        elif not isinstance(due_date_value, str):
            return jsonify({"message": "Invalid due date format"}), 400
        else:
            try:
                parsed_date = date.fromisoformat(due_date_value)
            except ValueError:
                return jsonify({"message": "Invalid due date format"}), 400
            
            if parsed_date.isoformat() != due_date_value:
                return jsonify({"message": "Use YYYY-MM-DD date format"}), 400
            
            task.due_date = parsed_date
        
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
