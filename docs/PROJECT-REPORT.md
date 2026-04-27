# Coupon Management System Project Report

Generated on 2026-04-27.

# Synopsis

## Project Title

Coupon Management System

## Project Category

Management

## Synopsis

Coupon Management System is a web-based management system designed to help users manage Coupon Products, Coupon Customers, Coupon Orders, Coupon Payments, and Coupon Return Requests through a secure dashboard, structured CRUD workflows, reports, and audit history.

The project uses the Student Project Factory management template and adapts it for the coupon domain. It includes domain-specific modules, sample seed data, dashboard statistics, API documentation, and demo credentials so students can run and explain the project confidently.

## Main Features

- Process Order: Process Order for coupon management with clear steps, ownership, and audit-ready status updates.
- Handle Return: Handle Return for coupon management with clear steps, ownership, and audit-ready status updates.
- Update Store Offer: Update Store Offer for coupon management with clear steps, ownership, and audit-ready status updates.

## Main Modules

- Dashboard
- Coupon Products
- Coupon Customers
- Coupon Orders
- Coupon Payments
- Coupon Return Requests
- Process Order
- Handle Return
- Update Store Offer
- Reports
- Audit Trail

## Technology Stack

- Frontend: HTML + Tailwind
- Backend: Node.js + Express
- Database: PostgreSQL
- API Docs: Swagger
- Runtime: Docker Compose

## Domain Entities

- Coupon Products: Coupon Product Code, Coupon Product Name, Coupon Category, Retail & Store Management Owner, Coupon Product Status, Coupon SKU Code, Coupon Price, Coupon Stock
- Coupon Customers: Coupon Customer Code, Coupon Customer Name, Coupon Category, Retail & Store Management Owner, Coupon Customer Status, Coupon Customer Code, Coupon Phone Number, Coupon Loyalty Points
- Coupon Orders: Coupon Order Code, Coupon Order Name, Coupon Category, Retail & Store Management Owner, Coupon Order Status, Coupon Order Number, Coupon Order Date, Coupon Order Value
- Coupon Payments: Coupon Payment Code, Coupon Payment Name, Coupon Category, Retail & Store Management Owner, Coupon Payment Status, Coupon Payment Number, Coupon Payment Method, Coupon Payment Status
- Coupon Return Requests: Coupon ReturnRequest Code, Coupon ReturnRequest Name, Coupon Category, Retail & Store Management Owner, Coupon ReturnRequest Status, Coupon Return Number, Coupon Return Reason, Coupon Refund Amount

## Domain Workflows

- Process Order: Select Customer -> Add Products -> Apply Discount -> Complete Payment
- Handle Return: Find Order -> Capture Reason -> Approve Refund -> Restock Product
- Update Store Offer: Select Products -> Set Discount -> Approve Campaign -> Publish Offer

## Demo Access

```txt
Email: admin@example.com
Password: Admin@123
```


---

# Abstract

Coupon Management System is developed to simplify and digitize the daily operations of a coupon management environment. Manual record keeping can cause delays, duplicate entries, weak reporting, and difficulty in tracking important activities. This system provides a centralized platform for managing Coupon Products, Coupon Customers, Coupon Orders, Coupon Payments, and Coupon Return Requests with proper authentication, validation, reports, and audit logs.

The application follows a modular architecture with separate frontend, backend, and database layers. The frontend uses HTML + Tailwind to provide a clean student-friendly dashboard, while the backend uses Node.js + Express to expose REST APIs documented through Swagger. PostgreSQL stores structured data such as Coupon Products, Coupon Customers, Coupon Orders, Coupon Payments, and Coupon Return Requests and configured domain workflows.

The project includes seed data based on domain records with code, title, description, and status, staff users and administrators, and Process Order, Handle Return, Update Store Offer. This makes the system easy to demonstrate during project reviews, viva sessions, and final-year submissions.


---

# Problem Statement

Organizations in the coupon domain often manage Coupon Products, Coupon Customers, Coupon Orders, Coupon Payments, and Coupon Return Requests using paper registers, spreadsheets, or disconnected tools. These methods become difficult to maintain as data volume increases.

## Existing Problems

- Data is scattered across multiple files or registers.
- Searching and updating Coupon Products takes unnecessary time.
- Reports are prepared manually and may contain mistakes.
- Tracking Process Order and recent activity is difficult.
- There is no consistent audit history for important changes.
- Students and administrators cannot easily demonstrate a complete digital workflow.

## Proposed Problem Solution

Coupon Management System solves these issues by providing a centralized web application with login, dashboard statistics, CRUD modules, reports, seed data, and documented APIs. The system is designed so that users can manage Coupon Products, Coupon Customers, Coupon Orders, Coupon Payments, and Coupon Return Requests in a structured and reliable way.


---

# Objectives

The main objective of Coupon Management System is to build a complete and easy-to-understand management system for the coupon domain.

## Primary Objectives

- Provide secure admin login and protected dashboard access.
- Manage Coupon Products, Coupon Customers, Coupon Orders, Coupon Payments, and Coupon Return Requests using CRUD operations.
- Store all project data in PostgreSQL.
- Provide dashboard statistics such as Total Orders, Sales Revenue, Pending Returns, and Active Customers.
- Generate reports for monitoring and decision-making.
- Maintain audit logs for important user actions.
- Provide Swagger API documentation for backend testing.
- Include seed data for quick demonstration.

## Learning Objectives

- Understand full-stack project structure.
- Learn REST API design using Node.js + Express.
- Practice database modeling and relationships.
- Build reusable frontend components.
- Use Docker Compose for local deployment.
- Prepare documentation required for college submission.


---

# Major Project Profile

## Project Category

Final Year Major Project

## Complexity

advanced

## Problem Depth

Coupon Management System is positioned as a final-year major project.

## Advanced Modules

- Advanced module enrichment not available.

## Major Workflows

- Workflow enrichment not available.

## Analytics Reports

- Analytics enrichment not available.

## Config-Driven Generation Scope

Generation mode: deterministic-config

- Domain configuration was used for modules, workflows, seed data, and documentation.

## Acceptance Tests

- Standard validation checks apply.


---

# System Requirements

## Functional Requirements

- The system shall allow admin login using demo credentials.
- The system shall display dashboard statistics for Coupon Management System.
- The system shall allow users to create, view, update, and delete Coupon Products, Coupon Customers, Coupon Orders, Coupon Payments, and Coupon Return Requests.
- The system shall support searching and filtering Coupon Products.
- The system shall provide reports for key project data.
- The system shall maintain audit logs for important actions.
- The system shall expose REST APIs with Swagger documentation.

## Non-Functional Requirements

- The system should be easy to run locally.
- The UI should be simple and student-friendly.
- API responses should be structured and consistent.
- The database should support project data and domain-specific seed data.
- The project should be portable through Docker Compose.
- Documentation should be clear enough for viva and submission.

## Users

- Admin
- Staff or operator
- Viewer or report user


---

# Software Requirements

## Development Software

- Node.js 20 or later
- pnpm package manager
- Docker Desktop or Docker Engine
- PostgreSQL, provided through Docker Compose or local configuration
- VS Code, Cursor, or another code editor
- Git

## Application Software

- Frontend: HTML + Tailwind
- Backend framework: Node.js + Express
- Database: PostgreSQL
- API documentation: Swagger
- Authentication: JWT-based auth structure

## Browser Requirement

Any modern browser such as Chrome, Edge, Firefox, or Safari can be used to access the frontend and Swagger documentation.


---

# Hardware Requirements

## Minimum Requirements

- Processor: Dual-core processor
- RAM: 4 GB
- Storage: 2 GB free space
- Network: Localhost access for frontend, backend, and database services

## Recommended Requirements

- Processor: Quad-core processor
- RAM: 8 GB or more
- Storage: 5 GB free space
- Docker-compatible development machine

## Deployment Environment

For college demonstration, the project can run on a laptop using Docker Compose. A separate production server is not required for basic project submission.


---

# Module Description

Coupon Management System is divided into modules so each part of the system has a clear responsibility.

## Core Modules

- Dashboard: Shows Coupon Products, Coupon Customers, Coupon Orders, Coupon Payments, and Coupon Return Requests statistics, insight panels, and domain workflow status.
- Coupon Products: Manages coupon products with coupon product code, coupon product name, coupon category, retail & store management owner, coupon product status, coupon sku code, coupon price, coupon stock.
- Coupon Customers: Manages coupon customers with coupon customer code, coupon customer name, coupon category, retail & store management owner, coupon customer status, coupon customer code, coupon phone number, coupon loyalty points.
- Coupon Orders: Manages coupon orders with coupon order code, coupon order name, coupon category, retail & store management owner, coupon order status, coupon order number, coupon order date, coupon order value.
- Coupon Payments: Manages coupon payments with coupon payment code, coupon payment name, coupon category, retail & store management owner, coupon payment status, coupon payment number, coupon payment method, coupon payment status.
- Coupon Return Requests: Manages coupon return requests with coupon returnrequest code, coupon returnrequest name, coupon category, retail & store management owner, coupon returnrequest status, coupon return number, coupon return reason, coupon refund amount.
- Process Order: Supports workflow steps such as Select Customer, Add Products, Apply Discount, Complete Payment.
- Handle Return: Supports workflow steps such as Find Order, Capture Reason, Approve Refund, Restock Product.
- Update Store Offer: Supports workflow steps such as Select Products, Set Discount, Approve Campaign, Publish Offer.
- Reports: Provides summary views for Coupon Products, Coupon Customers, Coupon Orders, Coupon Payments, and Coupon Return Requests and configured workflows.
- Audit Trail: Tracks important actions performed in the system.

## Domain Entities

- Coupon Products: Coupon Product Code, Coupon Product Name, Coupon Category, Retail & Store Management Owner, Coupon Product Status, Coupon SKU Code, Coupon Price, Coupon Stock
- Coupon Customers: Coupon Customer Code, Coupon Customer Name, Coupon Category, Retail & Store Management Owner, Coupon Customer Status, Coupon Customer Code, Coupon Phone Number, Coupon Loyalty Points
- Coupon Orders: Coupon Order Code, Coupon Order Name, Coupon Category, Retail & Store Management Owner, Coupon Order Status, Coupon Order Number, Coupon Order Date, Coupon Order Value
- Coupon Payments: Coupon Payment Code, Coupon Payment Name, Coupon Category, Retail & Store Management Owner, Coupon Payment Status, Coupon Payment Number, Coupon Payment Method, Coupon Payment Status
- Coupon Return Requests: Coupon ReturnRequest Code, Coupon ReturnRequest Name, Coupon Category, Retail & Store Management Owner, Coupon ReturnRequest Status, Coupon Return Number, Coupon Return Reason, Coupon Refund Amount

## Domain Workflows

- Process Order: Select Customer -> Add Products -> Apply Discount -> Complete Payment
- Handle Return: Find Order -> Capture Reason -> Approve Refund -> Restock Product
- Update Store Offer: Select Products -> Set Discount -> Approve Campaign -> Publish Offer

## Dashboard Statistics

- Total Orders
- Sales Revenue
- Pending Returns
- Active Customers

## Unique Domain Features

- Process Order: Process Order for coupon management with clear steps, ownership, and audit-ready status updates.
- Handle Return: Handle Return for coupon management with clear steps, ownership, and audit-ready status updates.
- Update Store Offer: Update Store Offer for coupon management with clear steps, ownership, and audit-ready status updates.

## Seed Data Theme

- Primary Data: domain records with code, title, description, and status
- People / Owners: staff users and administrators
- Workflows: Process Order, Handle Return, Update Store Offer


---

# ER Diagram

This ER diagram describes the main database relationships for Coupon Management System.

```mermaid
erDiagram
  USERS ||--o{ AUDIT_LOGS : performs
  USERS ||--o{ DOMAIN_ITEMS : manages
  DOMAIN_ITEMS ||--o{ AUDIT_LOGS : tracks
  USERS {
    uuid id
    string name
    string email
    string role
  }
  DOMAIN_ITEMS {
    uuid id
    string entityName
    json payload
    string status
  }
  AUDIT_LOGS {
    uuid id
    string action
    string entity
    datetime createdAt
  }
```

## Domain Mapping

The data model includes users, roles, audit logs, and domain collections for Coupon Products, Coupon Customers, Coupon Orders, Coupon Payments, Coupon Return Requests. Key fields include Coupon Products with Coupon Product Code, Coupon Product Name, Coupon Category, Retail & Store Management Owner, Coupon Product Status, Coupon SKU Code, Coupon Price, Coupon Stock; Coupon Customers with Coupon Customer Code, Coupon Customer Name, Coupon Category, Retail & Store Management Owner, Coupon Customer Status, Coupon Customer Code, Coupon Phone Number, Coupon Loyalty Points; Coupon Orders with Coupon Order Code, Coupon Order Name, Coupon Category, Retail & Store Management Owner, Coupon Order Status, Coupon Order Number, Coupon Order Date, Coupon Order Value; Coupon Payments with Coupon Payment Code, Coupon Payment Name, Coupon Category, Retail & Store Management Owner, Coupon Payment Status, Coupon Payment Number, Coupon Payment Method, Coupon Payment Status; Coupon Return Requests with Coupon ReturnRequest Code, Coupon ReturnRequest Name, Coupon Category, Retail & Store Management Owner, Coupon ReturnRequest Status, Coupon Return Number, Coupon Return Reason, Coupon Refund Amount.

## Entity Field Summary

- Coupon Products: Coupon Product Code, Coupon Product Name, Coupon Category, Retail & Store Management Owner, Coupon Product Status, Coupon SKU Code, Coupon Price, Coupon Stock
- Coupon Customers: Coupon Customer Code, Coupon Customer Name, Coupon Category, Retail & Store Management Owner, Coupon Customer Status, Coupon Customer Code, Coupon Phone Number, Coupon Loyalty Points
- Coupon Orders: Coupon Order Code, Coupon Order Name, Coupon Category, Retail & Store Management Owner, Coupon Order Status, Coupon Order Number, Coupon Order Date, Coupon Order Value
- Coupon Payments: Coupon Payment Code, Coupon Payment Name, Coupon Category, Retail & Store Management Owner, Coupon Payment Status, Coupon Payment Number, Coupon Payment Method, Coupon Payment Status
- Coupon Return Requests: Coupon ReturnRequest Code, Coupon ReturnRequest Name, Coupon Category, Retail & Store Management Owner, Coupon ReturnRequest Status, Coupon Return Number, Coupon Return Reason, Coupon Refund Amount


---

# UML Diagrams

## Use Case Diagram

```mermaid
flowchart LR
  Admin((Admin))
  Staff((Staff))
  Viewer((Viewer))

  Login[Login]
  Dashboard[View Dashboard]
  ManagePrimary[Manage Coupon Products]
  ManageWorkflow[Run Process Order]
  Reports[View Reports]
  Audit[View Audit Log]

  Admin --> Login
  Staff --> Login
  Viewer --> Login
  Admin --> Dashboard
  Staff --> Dashboard
  Viewer --> Dashboard
  Admin --> ManagePrimary
  Staff --> ManagePrimary
  Admin --> ManageWorkflow
  Staff --> ManageWorkflow
  Admin --> Reports
  Viewer --> Reports
  Admin --> Audit
```

## Class Diagram

```mermaid
classDiagram
  class User {
    +id
    +name
    +email
    +role
  }
  class DomainItem {
    +id
    +entityName
    +payload
    +status
  }
  class AuditLog {
    +id
    +action
    +entity
    +createdAt
  }

  User "1" --> "*" DomainItem
  DomainItem "1" --> "*" AuditLog
  User "1" --> "*" AuditLog
```

## Sequence Diagram

```mermaid
sequenceDiagram
  actor Admin
  participant UI as Frontend
  participant API as Backend API
  participant DB as PostgreSQL

  Admin->>UI: Submit login
  UI->>API: POST /api/auth/login
  API->>DB: Verify user
  DB-->>API: User found
  API-->>UI: JWT token
  Admin->>UI: Create Coupon Products
  UI->>API: POST /api/domain/CouponProduct
  API->>DB: Save CouponProduct
  API-->>UI: Created response
```


---

# API Documentation

The backend exposes REST APIs for Coupon Management System. Swagger documentation is available at:

```txt
http://localhost:18080/api/docs
```

## Authentication

| Method | Endpoint | Purpose |
| --- | --- | --- |
| POST | `/api/auth/login` | Login and receive an access token |

## Common APIs

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/api/health` | Check backend health |
| GET | `/api/dashboard/stats` | Fetch dashboard statistics |
| GET | `/api/reports/summary` | View report summary |
| GET | `/api/audit-log` | View audit history |

## Domain APIs

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/api/domain/CouponProduct` | List Coupon Products |
| POST | `/api/domain/CouponProduct` | Create Coupon Products entry |
| GET | `/api/domain/CouponCustomer` | List Coupon Customers |
| POST | `/api/domain/CouponCustomer` | Create Coupon Customers entry |
| GET | `/api/domain/CouponOrder` | List Coupon Orders |
| POST | `/api/domain/CouponOrder` | Create Coupon Orders entry |
| GET | `/api/domain/CouponPayment` | List Coupon Payments |
| POST | `/api/domain/CouponPayment` | Create Coupon Payments entry |
| GET | `/api/domain/CouponReturnRequest` | List Coupon Return Requests |
| POST | `/api/domain/CouponReturnRequest` | Create Coupon Return Requests entry |

## Demo Login

```json
{
  "email": "admin@example.com",
  "password": "Admin@123"
}
```


---

# Test Cases

| Test Case ID | Scenario | Steps | Expected Result |
| --- | --- | --- | --- |
| TC-001 | Admin login | Enter valid demo credentials and submit | Dashboard opens successfully |
| TC-002 | Invalid login | Enter wrong password and submit | Error message is displayed |
| TC-003 | View dashboard | Login and open dashboard | Statistics for Total Orders, Sales Revenue, Pending Returns, and Active Customers are shown |
| TC-004 | Create CouponProduct | Open Coupon Products page and submit valid form | New CouponProduct entry is created |
| TC-005 | Edit record | Update an existing Coupon Products item | Updated values are saved |
| TC-006 | Delete record | Delete an existing item after confirmation | Item is removed or marked inactive |
| TC-007 | Search Coupon Products | Search by domain fields | Matching Coupon Products are displayed |
| TC-008 | View reports | Open reports page | Summary report loads correctly |
| TC-009 | Swagger check | Open `/api/docs` | Swagger documentation is visible |
| TC-010 | Health check | Call `/api/health` | API returns healthy status |

## Domain-Specific Test Focus

The tester should verify that seed data correctly represents domain records with code, title, description, and status, staff users and administrators, and Process Order, Handle Return, Update Store Offer.


---

# Future Scope

Coupon Management System can be extended with more advanced features after the base project is complete.

## Possible Enhancements

- Add role-based permissions for each module.
- Add advanced analytics and charts.
- Add PDF and Excel export for reports.
- Add email or SMS notifications.
- Add file upload support for documents and receipts.
- Add multi-branch or multi-location support.
- Add mobile-friendly progressive web app behavior.
- Add automated backups for PostgreSQL.
- Add approval workflows for important Process Order actions.

## Domain-Specific Enhancements

- Process Order: Process Order for coupon management with clear steps, ownership, and audit-ready status updates.
- Handle Return: Handle Return for coupon management with clear steps, ownership, and audit-ready status updates.
- Update Store Offer: Update Store Offer for coupon management with clear steps, ownership, and audit-ready status updates.


---

# Conclusion

Coupon Management System provides a complete full-stack management project for the coupon domain. It solves common problems related to manual record keeping, slow searching, weak reporting, and lack of centralized data.

The system includes secure login, dashboard statistics, CRUD modules, reports, audit logs, seed data, API documentation, and Docker-based setup. The project also helps students understand frontend development, backend APIs, database design, authentication, deployment, and project documentation.

Overall, Coupon Management System is suitable for college demonstrations, viva preparation, and final-year project submission because it combines practical domain features with a clear and explainable technical architecture.

