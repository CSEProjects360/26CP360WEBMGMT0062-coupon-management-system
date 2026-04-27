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
