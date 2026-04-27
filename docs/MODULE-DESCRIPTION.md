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
