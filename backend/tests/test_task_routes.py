def register_and_login(client, email="test@example.com"):
    client.post(
        "/api/auth/register",
        json={
            "full_name": "Test User",
            "email": email,
            "password": "TestPassword123!",
        },
    )
    
    response = client.post(
        "/api/auth/login",
        json={
            "email": email,
            "password": "TestPassword123!",
        },
    )
    
    token = response.json["access_token"]
    
    return {
        "Authorization": f"Bearer {token}"
    }

def test_create_task(client):
    headers = register_and_login(client)
    
    response = client.post(
        "/api/tasks",
        headers=headers,
        json={
            "title": "Complete TaskFlow",
            "description": "Finish the backend development",
            "priority": "High",
            "category": "Study",
            "due_date": "2026-12-25",
        },
    )
    
    assert response.status_code == 201
    assert response.json["message"] == "Task created successfully"
    assert response.json["task"]["title"] == "Complete TaskFlow"
    assert response.json["task"]["priority"] == "High"
    assert response.json["task"]["category"] == "Study"

def test_get_all_tasks(client):
    headers = register_and_login(client)
    
    client.post(
        "/api/tasks",
        headers=headers,
        json={"title": "Task One"},
    )
    
    client.post(
        "/api/tasks",
        headers=headers,
        json={"title": "Task Two"},
    )
    
    response = client.get(
        "/api/tasks",
        headers=headers,
    )
    
    assert response.status_code == 200
    assert len(response.json["tasks"]) == 2
    assert response.json["tasks"][0]["title"] == "Task Two"
    assert response.json["tasks"][1]["title"] == "Task One"

def test_get_single_task(client):
    headers = register_and_login(client)
    
    create_response = client.post(
        "/api/tasks",
        headers=headers,
        json={"title": "Learn Flask"},
    )
    
    task_id = create_response.json["task"]["id"]
    
    response  = client.get(
        f"/api/tasks/{task_id}",
        headers=headers,
    )
    
    assert response.status_code == 200
    assert response.json["task"]["id"] == task_id
    assert response.json["task"]["title"] == "Learn Flask"

def test_update_task(client):
    headers = register_and_login(client)
    
    create_response = client.post(
        "/api/tasks",
        headers=headers,
        json={"title": "Original task"},
    )
    
    task_id = create_response.json["task"]["id"]
    
    response = client.put(
        f"/api/tasks/{task_id}",
        headers=headers,
        json={
            "title": "Updated task",
            "priority": "High",
            "completed": True,
        },
    )
    
    assert response.status_code == 200
    assert response.json["message"] == "Task updated successfully"
    assert response.json["task"]["title"] == "Updated task"
    assert response.json["task"]["priority"] == "High"
    assert response.json["task"]["completed"] is True

def test_delete_task(client):
    headers = register_and_login(client)
    
    create_response = client.post(
        "/api/tasks",
        headers=headers,
        json={"title": "Task to delete"},
    )
    
    task_id = create_response.json["task"]["id"]
    
    response = client.delete(
        f"/api/tasks/{task_id}",
        headers=headers,
    )
    
    assert response.status_code == 200
    assert response.json["message"] == "Task deleted successfully"
    
    get_response = client.get(
        f"/api/tasks/{task_id}",
        headers=headers,
    )
    
    assert get_response.status_code == 404

def test_user_cannot_access_another_users_task(client):
    user_one_headers = register_and_login(
        client,
        email="userone@example.com",
    )
    
    create_response = client.post(
        "/api/tasks",
        headers=user_one_headers,
        json={"title": "Private task"},
    )
    
    task_id = create_response.json["task"]["id"]
    
    user_two_headers = register_and_login(
        client,
        email="usertwo@example.com",
    )
    
    response = client.get(
        f"/api/tasks/{task_id}",
        headers=user_two_headers,
    )
    
    assert response.status_code == 404
    assert response.json["message"] == "Task not found"

def test_create_task_with_invalid_priority(client):
    headers = register_and_login(client)
    
    response = client.post(
        "/api/tasks",
        headers=headers,
        json={
            "title": "Test task",
            "priority": "Urgent",
        },
    )
    
    assert response.status_code == 400
    assert response.json["message"] == "Invalid task priority"

def test_create_task_with_invalid_category(client):
    headers = register_and_login(client)
    
    response = client.post(
        "/api/tasks",
        headers=headers,
        json={
            "title": "Test task",
            "category": "Shopping",
        },
    )
    
    assert response.status_code == 400
    assert response.json["message"] == "Invalid task category"

def test_update_task_with_invalid_boolean(client):
    headers = register_and_login(client)
    
    create_response = client.post(
        "/api/tasks",
        headers=headers,
        json={"title": "Test task"},
    )
    
    task_id = create_response.json["task"]["id"]
    
    response = client.put(
        f"/api/tasks/{task_id}",
        headers=headers,
        json={"completed": "true"},
    )
    
    assert response.status_code == 400
    assert response.json["message"] == "Completed must be a boolean"

def test_create_task_with_invalid_description(client):
    headers = register_and_login(client)
    
    response = client.post(
        "/api/tasks",
        headers=headers,
        json={
            "title": "Test task",
            "description": 12345,
        },
    )
    
    assert response.status_code == 400
    assert response.json["message"] == "Description must be text"
    
def test_create_task_with_invalid_due_date(client):
    headers = register_and_login(client)
    
    response = client.post(
        "/api/tasks",
        headers=headers,
        json={
            "title": "Test task",
            "due_date": 2026-13-45,
        },
    )
    
    assert response.status_code == 400
    assert response.json["message"] == "Invalid due date format"

def test_update_task_with_invalid_due_date(client):
    headers = register_and_login(client)
    
    create_response = client.post(
        "/api/tasks",
        headers=headers,
        json={"title": "Test task"},
    )
    
    task_id = create_response.json["task"]["id"]
    
    response = client.put(
        f"/api/tasks/{task_id}",
        headers=headers,
        json={"due_date": "2026-13-45"},
    )
    
    assert response.status_code == 400
    assert response.json["message"] == "Invalid due date format"
    
def test_get_completed_tasks(client):
    headers = register_and_login(client)

    client.post(
        "/api/tasks",
        headers=headers,
        json={"title": "Pending task"},
    )

    completed_response = client.post(
        "/api/tasks",
        headers=headers,
        json={"title": "Completed task"},
    )

    task_id = completed_response.json["task"]["id"]

    client.put(
        f"/api/tasks/{task_id}",
        headers=headers,
        json={"completed": True},
    )

    response = client.get(
        "/api/tasks?status=completed",
        headers=headers,
    )

    assert response.status_code == 200
    assert len(response.json["tasks"]) == 1
    assert response.json["tasks"][0]["title"] == "Completed task"
    assert response.json["tasks"][0]["completed"] is True

def test_get_pending_tasks(client):
    headers = register_and_login(client)

    client.post(
        "/api/tasks",
        headers=headers,
        json={"title": "Pending task"},
    )

    completed_response = client.post(
        "/api/tasks",
        headers=headers,
        json={"title": "Completed task"},
    )

    completed_task_id = completed_response.json["task"]["id"]

    client.put(
        f"/api/tasks/{completed_task_id}",
        headers=headers,
        json={"completed": True},
    )

    response = client.get(
        "/api/tasks?status=pending",
        headers=headers,
    )

    assert response.status_code == 200
    assert len(response.json["tasks"]) == 1
    assert response.json["tasks"][0]["title"] == "Pending task"
    assert response.json["tasks"][0]["completed"] is False

def test_get_tasks_with_invalid_status(client):
    headers = register_and_login(client)

    response = client.get(
        "/api/tasks?status=invalid",
        headers=headers,
    )

    assert response.status_code == 400
    assert response.json["message"] == "Invalid task status"
    
def test_get_tasks_by_priority(client):
    headers = register_and_login(client)
    
    client.post(
        "/api/tasks",
        headers=headers,
        json={
            "title": "Low priority task",
            "priority": "High",
        },
    )
    
    response = client.get(
        "/api/tasks?priority=High",
        headers=headers,
    )
    
    assert response.status_code == 200
    assert len(response.json["tasks"]) == 1
    assert response.json["tasks"][0]["priority"] == "High"
    
def test_get_tasks_with_invalid_priority_filter(client):
    headers = register_and_login(client)
    
    response = client.get(
        "/api/tasks?priority=Urgent",
        headers=headers,
    )
    
    assert response.status_code == 400
    assert response.json["message"] == "Invalid task priority"

def test_get_tasks_by_category(client):
    headers = register_and_login(client)
    
    client.post(
        "/api/tasks",
        headers=headers,
        json={
            "title": "Work task",
            "category": "Work",
        },
    )
    
    client.post(
        "/api/tasks",
        headers=headers,
        json={
            "title": "Study task",
            "category": "Study",
        },
    )
    
    response = client.get(
        "/api/tasks?category=Work",
        headers=headers,
    )
    
    assert response.status_code == 200
    assert len(response.json["tasks"]) == 1
    assert response.json["tasks"][0]["title"] == "Work task"
    assert response.json["tasks"][0]["category"] == "Work"
    
def test_get_tasks_with_invalid_category_filter(client):
    headers = register_and_login(client)
    
    response = client.get(
        "/api/tasks?category=Shopping",
        headers=headers,
    )
    
    assert response.status_code == 400
    assert response.json["message"] == "Invalid task category"

def test_search_tasks_by_title(client):
    headers = register_and_login(client)
    
    client.post(
        "/api/tasks",
        headers=headers,
        json={"title": "Complete React project"},
    )
    
    response = client.get(
        "/api/tasks?search=React",
        headers=headers,
    )
    
    assert response.status_code == 200
    assert len(response.json["tasks"]) == 1
    assert response.json["tasks"][0]["title"] == "Complete React project"
    
def test_search_tasks_is_case_insensititve(client):
    headers = register_and_login(client)
    
    client.post(
        "/api/tasks",
        headers=headers,
        json={"title": "Learn React development"},
    )
    
    response = client.get(
        "/api/tasks?search=react",
        headers=headers,
    )
    
    assert response.status_code == 200
    assert len(response.json["tasks"]) == 1
    assert response.json["tasks"][0]["title"] == "Learn React development"
    
def test_search_tasks_with_no_matches(client):
    headers = register_and_login(client)
    
    client.post(
        "/api/tasks",
        headers=headers,
        json={"title": "Complete React project"},
    )
    
    response = client.get(
        "/api/tasks?search=Java",
        headers=headers,
    )
    
    assert response.status_code == 200
    assert len(response.json["tasks"]) == 0

def test_get_tasks_sorted_newest_first(client):
    headers = register_and_login(client)
    
    client.post(
        "/api/tasks",
        headers=headers,
        json={"title": "First task"},
    )
    
    client.post(
         "/api/tasks",
         headers=headers,
         json={"title": "Second task"},
    )
    
    response = client.get(
        "/api/tasks?sort=newest",
        headers=headers,
    )
    
    assert response.status_code == 200
    assert response.json["tasks"][0]["title"] == "Second task"
    assert response.json["tasks"][1]["title"] == "First task"
    
def test_get_tasks_sorted_oldest_first(client):
    headers = register_and_login(client)
    
    client.post(
        "/api/tasks",
        headers=headers,
        json={"title": "First task"}
    )
    
    client.post(
        "/api/tasks",
        headers=headers,
        json={"title": "Second task"}
    )
    
    response = client.get(
        "/api/tasks?sort=oldest",
        headers=headers,
    )
    
    assert response.status_code == 200
    assert response.json["tasks"][0]["title"] == "First task"
    assert response.json["tasks"][1]["title"] == "Second task"
    
def test_get_tasks_with_invalid_sort(client):
    headers = register_and_login(client)
    
    response = client.get(
        "/api/tasks?sort=random",
        headers=headers,
    )
    
    assert response.status_code == 400
    assert response.json["message"] == "Invalid sort option"

def test_get_tasks_sorted_by_due_date(client):
    headers = register_and_login(client)
    
    client.post(
        "/api/tasks",
        headers=headers,
        json={
            "title": "Later task",
            "due_date": "2026-12-30",
        },
    )
    client.post(
        "/api/tasks",
        headers=headers,
        json={
            "title": "Earlier task",
            "due_date": "2026-12-24",
        },
    )
    client.post(
        "/api/tasks",
        headers=headers,
        json={"title": "No due date task"},
    )
    
    response = client.get(
        "/api/tasks?sort=due_date",
        headers=headers,
    )
    tasks = response.json["tasks"]
    
    assert response.status_code == 200
    assert len(tasks) == 3
    assert tasks[0]["title"] == "Earlier task"
    assert tasks[1]["title"] == "Later task"
    assert tasks[2]["title"] == "No due date task"

def test_get_tasks_sorted_by_due_date_with_all_missing_dates(client):
    headers = register_and_login(client)
    
    client.post(
        "/api/tasks",
        headers=headers,
        json={"title": "First task"},
    )
    client.post(
        "/api/tasks",
        headers=headers,
        json={"title": "Second task"},
    )
    
    response = client.get(
        "/api/tasks?sort=due_date",
        headers=headers,
    )
    
    assert response.status_code == 200
    assert len(response.json["tasks"]) == 2
    assert all(
        task["due_date"] is None
        for task in response.json["tasks"]
    )

def test_get_tasks_sorted_by_priority(client):
    headers = register_and_login(client)
    
    client.post(
        "/api/tasks",
        headers=headers,
        json={
            "title": "Low priority task",
            "priority": "Low",
        },
    )
    client.post(
        "/api/tasks",
        headers=headers,
        json={
            "title": "High priority task",
            "priority": "High",
        },
    )
    client.post(
        "/api/tasks",
        headers=headers,
        json={
            "title": "Medium priority task",
            "priority": "Medium",
        },
    )
    
    response = client.get(
        "/api/tasks?sort=priority",
        headers=headers,
    )
    tasks = response.json["tasks"]
    
    assert response.status_code == 200
    assert len(tasks) == 3
    assert tasks[0]["priority"] == "High"
    assert tasks[1]["priority"] == "Medium"
    assert tasks[2]["priority"] == "Low"
    
def test_priority_sorting_with_other_filters(client):
    headers = register_and_login(client)
    
    client.post(
        "/api/tasks",
        headers=headers,
        json={
            "title": "High priority pending task",
            "priority": "High",
            "completed": False,
        },
    )
    client.post(
        "/api/tasks",
        headers=headers,
        json={
            "title": "Medium priority pending task",
            "priority": "Medium",
            "completed": False,
        },
    )
    client.post(
        "/api/tasks",
        headers=headers,
        json={
            "title": "High priority completed task",
            "priority": "High",
            "completed": True,
        },
    )
    
    response = client.get(
        "/api/tasks?status=pending&sort=priority",
        headers=headers,
    )
    tasks = response.json["tasks"]
    
    assert response.status_code == 200
    assert len(tasks) == 2
    assert tasks[0]["priority"] == "High"
    assert tasks[1]["priority"] == "Medium"
