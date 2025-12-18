# Minimalistic backend

Express / TypeSrcipt / Prisma backend that is updated to Prisma version 7.

## Routes

## Flow
- Request lifecycle (simplified sequence):

```mermaid
sequenceDiagram
    autonumber
    participant Client
    participant Router
    participant Controller
    participant Prisma
    participant Response

    Client->>Router: HTTP request
    Router->>Controller: Dispatch to handler
    Controller->>Prisma: Query/Mutate database
    Prisma-->>Controller: Data / errors
    Controller-->>Response: Build DTO (meta + data)
    Response-->>Client: JSON response
```

## ER diagram

```mermaid
erDiagram
  TASK ||--o{ BOOKING : "is scheduled as"
  DAY  ||--o{ BOOKING : "has"
  TIMESLOT ||--o{ BOOKING : "uses"

  TASK {
    int task_id PK
    string title
    string description
    string status
    datetime created_at
  }

  DAY {
    date date PK
  }

  TIMESLOT {
    int slot_id PK
    int slot_index "0-23"
    time start_time
    time end_time
  }

  BOOKING {
    int booking_id PK
    date date FK
    int slot_id FK
    int task_id FK
  }
```

## JSON

For every request the following response is given

```json
"meta":{
    "count": 16,
    "title": "title of the request",
    "url": "original url of the requests"
},
"data": [
    "route-to-individual item"
]

```
