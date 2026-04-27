# Class Diagram

```mermaid
classDiagram
  class User {
    +id
    +name
    +email
    +role
  }
  class CouponProduct {
    +productCode
    +name
    +category
    +ownerName
    +status
    +sku
  }
  class CouponCustomer {
    +customerCode
    +name
    +category
    +ownerName
    +status
    +customerCode
  }
  class CouponOrder {
    +orderCode
    +name
    +category
    +ownerName
    +status
    +orderNo
  }
  class CouponPayment {
    +paymentCode
    +name
    +category
    +ownerName
    +status
    +paymentNo
  }
  class CouponReturnRequest {
    +returnRequestCode
    +name
    +category
    +ownerName
    +status
    +returnNo
  }
  class AuditLog {
    +id
    +action
    +entity
    +createdAt
  }
  CouponProduct --> CouponCustomer
  CouponProduct --> CouponOrder
  CouponProduct --> CouponPayment
  CouponProduct --> CouponReturnRequest
  User --> AuditLog
```
