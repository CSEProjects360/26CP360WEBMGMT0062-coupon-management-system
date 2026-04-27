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
