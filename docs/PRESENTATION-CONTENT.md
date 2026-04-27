# Presentation Content

## Project

Coupon Management System

## Slide 1: Title

Coupon Management System

Final Year Major Project using HTML + Tailwind, Node.js + Express, PostgreSQL, Swagger, Docker, and config-driven generation.

## Slide 2: Problem Statement

Manual handling of Coupon Products, Coupon Customers, Coupon Orders, Coupon Payments, and Coupon Return Requests causes delays, duplicate entries, weak reporting, and poor tracking in the coupon domain.

## Slide 3: Objectives

Provide secure login, domain workflows, analytics dashboard, reports, audit history, seed data, documented APIs, and student-ready project material.

## Slide 4: Existing System

Existing work is usually managed using paper registers, spreadsheets, or disconnected tools with limited validation and reporting.

## Slide 5: Proposed System

Coupon Management System centralizes Coupon Products, Coupon Customers, Coupon Orders, Coupon Payments, and Coupon Return Requests in one web application with a frontend dashboard, backend REST API, and PostgreSQL storage.

## Slide 6: Technology Stack

Frontend: HTML + Tailwind
Backend: Node.js + Express
Database: PostgreSQL
API Docs: Swagger
Runtime: Docker Compose

## Slide 7: System Architecture

Browser frontend communicates with the Node.js + Express API. The API validates requests, applies authentication, stores data in PostgreSQL, and exposes Swagger documentation.

## Slide 8: Modules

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

## Slide 9: Database Design

The data model includes users, roles, audit logs, and domain collections for Coupon Products, Coupon Customers, Coupon Orders, Coupon Payments, Coupon Return Requests. Key fields include Coupon Products with Coupon Product Code, Coupon Product Name, Coupon Category, Retail & Store Management Owner, Coupon Product Status, Coupon SKU Code, Coupon Price, Coupon Stock; Coupon Customers with Coupon Customer Code, Coupon Customer Name, Coupon Category, Retail & Store Management Owner, Coupon Customer Status, Coupon Customer Code, Coupon Phone Number, Coupon Loyalty Points; Coupon Orders with Coupon Order Code, Coupon Order Name, Coupon Category, Retail & Store Management Owner, Coupon Order Status, Coupon Order Number, Coupon Order Date, Coupon Order Value; Coupon Payments with Coupon Payment Code, Coupon Payment Name, Coupon Category, Retail & Store Management Owner, Coupon Payment Status, Coupon Payment Number, Coupon Payment Method, Coupon Payment Status; Coupon Return Requests with Coupon ReturnRequest Code, Coupon ReturnRequest Name, Coupon Category, Retail & Store Management Owner, Coupon ReturnRequest Status, Coupon Return Number, Coupon Return Reason, Coupon Refund Amount.

## Slide 10: Screenshots Placeholder

Use screenshots from docs/screenshots: login page, dashboard, management pages, reports, audit log, and Swagger.

## Slide 11: Testing

Testing includes backend build, frontend build, Docker config, migration, seed, health endpoint, Swagger endpoint, login API, CRUD smoke test, browser smoke test, screenshots, and uniqueness validation.

## Slide 12: Future Scope

- Process Order: Process Order for coupon management with clear steps, ownership, and audit-ready status updates.
- Handle Return: Handle Return for coupon management with clear steps, ownership, and audit-ready status updates.
- Update Store Offer: Update Store Offer for coupon management with clear steps, ownership, and audit-ready status updates.
- PDF/Excel export
- role-based permissions
- email/SMS notifications
- advanced analytics

## Slide 13: Conclusion

Coupon Management System is major-project ready because it includes working code, workflows, analytics scope, seed data, Docker setup, validation, browser testing, screenshots, config-driven project material, and complete submission documentation.
