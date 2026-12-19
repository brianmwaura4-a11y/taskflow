def register_user(client):
    return client.post(
        "/api/auth/register",
        json={
            "full_name": "Test User",
            "email": "test@example.com",
            "password": "TestPassword123!",
        },
    )
    
def test_user_registrtion(client):
    response = register_user(client)
    
    assert response.status_code == 201
    assert response.json["message"] == "Account created successfully"
    assert response.json["user"]["email"] == "test@example.com"
    
def test_duplicate_email_registration(client):
    register_user(client)
    
    response = register_user(client)
    
    assert response.status_code == 409
    assert response.json["message"] == "Email is already registered"
    
def test_successful_login(client):
    register_user(client)
    
    response = client.post(
        "/api/auth/login",
        json={
            "email": "test@example.com",
            "password": "TestPassword123!",
        },
    )
    
    assert response.status_code == 200
    assert "access_token" in response.json
    
def test_login_with_incorrect_password(client):
    register_user(client)
    
    response = client.post(
        "/api/auth/login",
        json={
            "email": "test@example.com",
            "password": "WrongPassword123!",
        },
    )
    
    assert response.status_code == 401
    
def test_authenticated_user_profile(client):
    register_user(client)
    
    login_response = client.post(
        "/api/auth/login",
        json={
            "email": "test@example.com",
            "password": "TestPassword123!",
        },
    )
    
    token = login_response.json["access_token"]
    
    response = client.get(
        "/api/auth/me",
        headers={"Authorization": f"Bearer {token}"},
    )
    
    assert response.status_code == 200
    assert response.json["user"]["email"] == "test@example.com"
    
def test_unauthenticated_user_cannot_access_profile(client):
    response = client.get("/api/auth/me")
    
    assert response.status_code == 401
