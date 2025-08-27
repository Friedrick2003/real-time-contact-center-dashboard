# Contact Center Realtime Dashboard

A realtime contact dashboard with CRUD, realtime updates (via WebSockets), authentication, and a dual-view UI (admin + public).

---

## Features
- Contact CRUD operations via REST API
- Realtime updates using Socket.IO
- Admin UI (secure login with JWT)
- Public read-only dashboard view
- Seeded dataset (150+ contacts)
- SQLite (default) with Postgres-ready support
- Docker + docker-compose setup
- Unit/integration tests (Vitest)
- Cypress E2E tests

---

## API Documentation

### Authentication
**POST** `/api/login`
- Body: `{ "username": "admin", "password": "password123" }`
- Response: `{ "token": "<jwt-token>" }`

### Contacts
**GET** `/api/contacts?page=1&limit=20`  
Paginated list of contacts.

**GET** `/api/contacts/:id`  
Get contact by ID.

**POST** `/api/contacts` (auth required)  
Create a new contact.  
Body:
```json
{
  "name": "Alice Doe",
  "email": "alice@example.com",
  "phone": "+1-555-1234",
  "company": "Acme Corp",
  "tags": ["client", "priority"],
  "notes": "First meeting scheduled."
}
```

**PUT** `/api/contacts/:id` (auth required)  
Update an existing contact.

**DELETE** `/api/contacts/:id` (auth required)  
Delete a contact.

---

## WebSocket Events

Namespace: `/contacts`

- `contacts:init`  
  Sent to clients on connect. Payload: list of contacts.

- `contacts:created`  
  Broadcast when a contact is created. Payload: contact object.

- `contacts:updated`  
  Broadcast when a contact is updated. Payload: contact object.

- `contacts:deleted`  
  Broadcast when a contact is deleted. Payload: `{ "id": "<contactId>" }`

---

## Cypress E2E Tests

Cypress tests are included under `web/cypress/e2e/`.  
Run them with:

```bash
cd web
npx cypress open
```

The following tests are included:
- Login with demo credentials
- Create a new contact
- Update an existing contact
- Delete a contact
- Verify realtime updates on the public view
