window.PROJECT_CONFIG = {
  "projectName": "coupon-management-system",
  "displayName": "Coupon Management",
  "shortDescription": "Coupon Management for retail & store management workflows, dashboard tracking, domain records, reports, and audit history.",
  "longDescription": "A student-ready coupon management generated from the management template with domain modules, seed data, reports, Swagger docs, Docker support, screenshots, viva questions, PPT content, and submission documentation.",
  "targetUsers": [
    "Store Admin",
    "Cashier",
    "Sales Manager",
    "Inventory Clerk"
  ],
  "useCases": [
    "Manage coupon products for Coupon Management",
    "Track coupon customers and operational ownership",
    "Run process order workflow",
    "Generate coupon reports and audit history"
  ],
  "projectCategory": "web",
  "projectCategoryName": "Web Application",
  "category": "Management",
  "layoutVariant": "sidebar-ops",
  "visualIdentity": {
    "icon": "ShoppingBag",
    "heroTitle": "Coupon Management Workspace",
    "heroSubtitle": "Coupon Management workspace for coupon products, coupon customers, coupon orders, coupon payments, guided workflows, reports, and audit history.",
    "vectorTitle": "Coupon Management vector dashboard",
    "vectorMotifs": [
      "Coupon Products",
      "Coupon Customers",
      "Coupon Orders",
      "Coupon Payments",
      "Coupon Return Requests"
    ],
    "badge": "Retail Major Project",
    "vectorStyle": "retail-vector"
  },
  "sidebarGroups": [
    {
      "group": "Store Operations",
      "items": [
        {
          "label": "Dashboard",
          "icon": "ShoppingCart",
          "route": "/dashboard",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 1
        },
        {
          "label": "Coupon Products",
          "icon": "Package",
          "route": "/coupon-products",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 2
        },
        {
          "label": "Coupon Customers",
          "icon": "Users",
          "route": "/coupon-customers",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 3
        },
        {
          "label": "Coupon Orders",
          "icon": "ShoppingCart",
          "route": "/coupon-orders",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 4
        },
        {
          "label": "Coupon Payments",
          "icon": "CreditCard",
          "route": "/coupon-payments",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 5
        },
        {
          "label": "Coupon Return Requests",
          "icon": "RotateCcw",
          "route": "/coupon-return-requests",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 6
        },
        {
          "label": "Process Order",
          "icon": "ShoppingBag",
          "route": "/coupon-workflows/process-order",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 7
        },
        {
          "label": "Handle Return",
          "icon": "ShoppingBag",
          "route": "/coupon-workflows/handle-return",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 8
        },
        {
          "label": "Update Store Offer",
          "icon": "ShoppingBag",
          "route": "/coupon-workflows/update-store-offer",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 9
        },
        {
          "label": "Reports",
          "icon": "BadgePercent",
          "route": "/reports",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 10
        },
        {
          "label": "Audit Trail",
          "icon": "History",
          "route": "/audit-logs",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 11
        }
      ]
    }
  ],
  "entities": [
    {
      "name": "CouponProduct",
      "plural": "Coupon Products",
      "route": "/coupon-products",
      "icon": "Package",
      "fields": [
        {
          "name": "productCode",
          "label": "Coupon Product Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Coupon Product Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Coupon Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Retail & Store Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Coupon Product Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "sku",
          "label": "Coupon SKU Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "price",
          "label": "Coupon Price",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "stock",
          "label": "Coupon Stock",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "relationships": [],
      "page": {
        "title": "Coupon Products",
        "createAction": "Add Coupon Product",
        "intro": "Coupon Management uses coupon products to handle coupon operations with domain-specific tracking.",
        "searchPlaceholder": "Search coupon products by code, name, category, owner, or status...",
        "emptyState": "No coupon products have been added yet.",
        "successMessage": "Coupon Product saved successfully.",
        "validationMessage": "Please enter valid coupon products details."
      },
      "seed": [
        {
          "productCode": "CP-2026-0001",
          "name": "Aarav Sharma",
          "category": "Coupon Operations",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "sku": "CP-2026-0001",
          "price": 1250,
          "stock": 14,
          "title": "Coupon Catalog Product"
        },
        {
          "productCode": "CP-2026-0002",
          "name": "Diya Patel",
          "category": "Coupon Service",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "sku": "CP-2026-0002",
          "price": 2500,
          "stock": 21,
          "title": "Coupon Discount Campaign"
        },
        {
          "productCode": "CP-2026-0003",
          "name": "Rohan Mehta",
          "category": "Coupon Review",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "sku": "CP-2026-0003",
          "price": 3750,
          "stock": 28,
          "title": "Coupon Delivery Request"
        },
        {
          "productCode": "CP-2026-0004",
          "name": "Ananya Rao",
          "category": "Coupon Support",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "sku": "CP-2026-0004",
          "price": 5000,
          "stock": 35,
          "title": "Coupon POS Order"
        },
        {
          "productCode": "CP-2026-0005",
          "name": "Kabir Singh",
          "category": "Coupon Operations",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "sku": "CP-2026-0005",
          "price": 6250,
          "stock": 42,
          "title": "Coupon Catalog Product"
        },
        {
          "productCode": "CP-2026-0006",
          "name": "Isha Nair",
          "category": "Coupon Service",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "sku": "CP-2026-0006",
          "price": 7500,
          "stock": 49,
          "title": "Coupon Discount Campaign"
        },
        {
          "productCode": "CP-2026-0007",
          "name": "Arjun Verma",
          "category": "Coupon Review",
          "ownerName": "Arjun Verma",
          "status": "Active",
          "sku": "CP-2026-0007",
          "price": 8750,
          "stock": 56,
          "title": "Coupon Delivery Request"
        },
        {
          "productCode": "CP-2026-0008",
          "name": "Meera Iyer",
          "category": "Coupon Support",
          "ownerName": "Meera Iyer",
          "status": "Pending Review",
          "sku": "CP-2026-0008",
          "price": 10000,
          "stock": 63,
          "title": "Coupon POS Order"
        },
        {
          "productCode": "CP-2026-0009",
          "name": "Vivaan Joshi",
          "category": "Coupon Operations",
          "ownerName": "Vivaan Joshi",
          "status": "Approved",
          "sku": "CP-2026-0009",
          "price": 11250,
          "stock": 70,
          "title": "Coupon Catalog Product"
        },
        {
          "productCode": "CP-2026-0010",
          "name": "Sara Khan",
          "category": "Coupon Service",
          "ownerName": "Sara Khan",
          "status": "In Progress",
          "sku": "CP-2026-0010",
          "price": 12500,
          "stock": 77,
          "title": "Coupon Discount Campaign"
        }
      ]
    },
    {
      "name": "CouponCustomer",
      "plural": "Coupon Customers",
      "route": "/coupon-customers",
      "icon": "Users",
      "fields": [
        {
          "name": "customerCode",
          "label": "Coupon Customer Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Coupon Customer Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Coupon Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Retail & Store Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Coupon Customer Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "customerCode",
          "label": "Coupon Customer Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "phone",
          "label": "Coupon Phone Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "loyaltyPoints",
          "label": "Coupon Loyalty Points",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "relationships": [],
      "page": {
        "title": "Coupon Customers",
        "createAction": "Manage Coupon Customer",
        "intro": "Coupon Management uses coupon customers to handle coupon operations with domain-specific tracking.",
        "searchPlaceholder": "Search coupon customers by code, name, category, owner, or status...",
        "emptyState": "No coupon customers have been added yet.",
        "successMessage": "Coupon Customer saved successfully.",
        "validationMessage": "Please enter valid coupon customers details."
      },
      "seed": [
        {
          "customerCode": "CC-2026-0001",
          "name": "Aarav Sharma",
          "category": "Coupon Operations",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "phone": "+91 9800000000",
          "loyaltyPoints": "Northstar Operations Coupon Customer 1",
          "title": "Coupon Catalog Product"
        },
        {
          "customerCode": "CC-2026-0002",
          "name": "Diya Patel",
          "category": "Coupon Service",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "phone": "+91 9800013791",
          "loyaltyPoints": "Greenfield Services Coupon Customer 2",
          "title": "Coupon Discount Campaign"
        },
        {
          "customerCode": "CC-2026-0003",
          "name": "Rohan Mehta",
          "category": "Coupon Review",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "phone": "+91 9800027582",
          "loyaltyPoints": "BluePeak Solutions Coupon Customer 3",
          "title": "Coupon Delivery Request"
        },
        {
          "customerCode": "CC-2026-0004",
          "name": "Ananya Rao",
          "category": "Coupon Support",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "phone": "+91 9800041373",
          "loyaltyPoints": "MetroCare Group Coupon Customer 4",
          "title": "Coupon POS Order"
        },
        {
          "customerCode": "CC-2026-0005",
          "name": "Kabir Singh",
          "category": "Coupon Operations",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "phone": "+91 9800055164",
          "loyaltyPoints": "Sunrise Associates Coupon Customer 5",
          "title": "Coupon Catalog Product"
        },
        {
          "customerCode": "CC-2026-0006",
          "name": "Isha Nair",
          "category": "Coupon Service",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "phone": "+91 9800068955",
          "loyaltyPoints": "Vertex Admin Office Coupon Customer 6",
          "title": "Coupon Discount Campaign"
        }
      ]
    },
    {
      "name": "CouponOrder",
      "plural": "Coupon Orders",
      "route": "/coupon-orders",
      "icon": "ShoppingCart",
      "fields": [
        {
          "name": "orderCode",
          "label": "Coupon Order Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Coupon Order Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Coupon Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Retail & Store Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Coupon Order Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "orderNo",
          "label": "Coupon Order Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "orderDate",
          "label": "Coupon Order Date",
          "type": "date",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "orderValue",
          "label": "Coupon Order Value",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "relationships": [],
      "page": {
        "title": "Coupon Orders",
        "createAction": "Manage Coupon Order",
        "intro": "Coupon Management uses coupon orders to handle coupon operations with domain-specific tracking.",
        "searchPlaceholder": "Search coupon orders by code, name, category, owner, or status...",
        "emptyState": "No coupon orders have been added yet.",
        "successMessage": "Coupon Order saved successfully.",
        "validationMessage": "Please enter valid coupon orders details."
      },
      "seed": [
        {
          "orderCode": "CO-2026-0001",
          "name": "Aarav Sharma",
          "category": "Coupon Operations",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "orderNo": "CO-2026-0001",
          "orderDate": "2026-05-01",
          "orderValue": 1250,
          "title": "Coupon Catalog Product"
        },
        {
          "orderCode": "CO-2026-0002",
          "name": "Diya Patel",
          "category": "Coupon Service",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "orderNo": "CO-2026-0002",
          "orderDate": "2026-05-02",
          "orderValue": 2500,
          "title": "Coupon Discount Campaign"
        },
        {
          "orderCode": "CO-2026-0003",
          "name": "Rohan Mehta",
          "category": "Coupon Review",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "orderNo": "CO-2026-0003",
          "orderDate": "2026-05-03",
          "orderValue": 3750,
          "title": "Coupon Delivery Request"
        },
        {
          "orderCode": "CO-2026-0004",
          "name": "Ananya Rao",
          "category": "Coupon Support",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "orderNo": "CO-2026-0004",
          "orderDate": "2026-05-04",
          "orderValue": 5000,
          "title": "Coupon POS Order"
        },
        {
          "orderCode": "CO-2026-0005",
          "name": "Kabir Singh",
          "category": "Coupon Operations",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "orderNo": "CO-2026-0005",
          "orderDate": "2026-05-05",
          "orderValue": 6250,
          "title": "Coupon Catalog Product"
        },
        {
          "orderCode": "CO-2026-0006",
          "name": "Isha Nair",
          "category": "Coupon Service",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "orderNo": "CO-2026-0006",
          "orderDate": "2026-05-06",
          "orderValue": 7500,
          "title": "Coupon Discount Campaign"
        }
      ]
    },
    {
      "name": "CouponPayment",
      "plural": "Coupon Payments",
      "route": "/coupon-payments",
      "icon": "CreditCard",
      "fields": [
        {
          "name": "paymentCode",
          "label": "Coupon Payment Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Coupon Payment Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Coupon Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Retail & Store Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Coupon Payment Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "paymentNo",
          "label": "Coupon Payment Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "paymentMethod",
          "label": "Coupon Payment Method",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "paymentStatus",
          "label": "Coupon Payment Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        }
      ],
      "relationships": [],
      "page": {
        "title": "Coupon Payments",
        "createAction": "Manage Coupon Payment",
        "intro": "Coupon Management uses coupon payments to handle coupon operations with domain-specific tracking.",
        "searchPlaceholder": "Search coupon payments by code, name, category, owner, or status...",
        "emptyState": "No coupon payments have been added yet.",
        "successMessage": "Coupon Payment saved successfully.",
        "validationMessage": "Please enter valid coupon payments details."
      },
      "seed": [
        {
          "paymentCode": "CP-2026-0001",
          "name": "Aarav Sharma",
          "category": "Coupon Operations",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "paymentNo": "CP-2026-0001",
          "paymentMethod": "Pending",
          "paymentStatus": "Active",
          "title": "Coupon Catalog Product"
        },
        {
          "paymentCode": "CP-2026-0002",
          "name": "Diya Patel",
          "category": "Coupon Service",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "paymentNo": "CP-2026-0002",
          "paymentMethod": "Approved",
          "paymentStatus": "Pending Review",
          "title": "Coupon Discount Campaign"
        },
        {
          "paymentCode": "CP-2026-0003",
          "name": "Rohan Mehta",
          "category": "Coupon Review",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "paymentNo": "CP-2026-0003",
          "paymentMethod": "Closed",
          "paymentStatus": "Approved",
          "title": "Coupon Delivery Request"
        },
        {
          "paymentCode": "CP-2026-0004",
          "name": "Ananya Rao",
          "category": "Coupon Support",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "paymentNo": "CP-2026-0004",
          "paymentMethod": "Active",
          "paymentStatus": "In Progress",
          "title": "Coupon POS Order"
        },
        {
          "paymentCode": "CP-2026-0005",
          "name": "Kabir Singh",
          "category": "Coupon Operations",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "paymentNo": "CP-2026-0005",
          "paymentMethod": "Pending",
          "paymentStatus": "Closed",
          "title": "Coupon Catalog Product"
        },
        {
          "paymentCode": "CP-2026-0006",
          "name": "Isha Nair",
          "category": "Coupon Service",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "paymentNo": "CP-2026-0006",
          "paymentMethod": "Approved",
          "paymentStatus": "Escalated",
          "title": "Coupon Discount Campaign"
        }
      ]
    },
    {
      "name": "CouponReturnRequest",
      "plural": "Coupon Return Requests",
      "route": "/coupon-return-requests",
      "icon": "RotateCcw",
      "fields": [
        {
          "name": "returnRequestCode",
          "label": "Coupon ReturnRequest Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Coupon ReturnRequest Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Coupon Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Retail & Store Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Coupon ReturnRequest Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "returnNo",
          "label": "Coupon Return Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "reason",
          "label": "Coupon Return Reason",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "refundAmount",
          "label": "Coupon Refund Amount",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "relationships": [],
      "page": {
        "title": "Coupon Return Requests",
        "createAction": "Manage Coupon ReturnRequest",
        "intro": "Coupon Management uses coupon return requests to handle coupon operations with domain-specific tracking.",
        "searchPlaceholder": "Search coupon return requests by code, name, category, owner, or status...",
        "emptyState": "No coupon return requests have been added yet.",
        "successMessage": "Coupon Return Request saved successfully.",
        "validationMessage": "Please enter valid coupon return requests details."
      },
      "seed": [
        {
          "returnRequestCode": "CRR-2026-0001",
          "name": "Aarav Sharma",
          "category": "Coupon Operations",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "returnNo": "CRR-2026-0001",
          "reason": "Northstar Operations Coupon Return Request 1",
          "refundAmount": 1250,
          "title": "Coupon Catalog Product"
        },
        {
          "returnRequestCode": "CRR-2026-0002",
          "name": "Diya Patel",
          "category": "Coupon Service",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "returnNo": "CRR-2026-0002",
          "reason": "Greenfield Services Coupon Return Request 2",
          "refundAmount": 2500,
          "title": "Coupon Discount Campaign"
        },
        {
          "returnRequestCode": "CRR-2026-0003",
          "name": "Rohan Mehta",
          "category": "Coupon Review",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "returnNo": "CRR-2026-0003",
          "reason": "BluePeak Solutions Coupon Return Request 3",
          "refundAmount": 3750,
          "title": "Coupon Delivery Request"
        },
        {
          "returnRequestCode": "CRR-2026-0004",
          "name": "Ananya Rao",
          "category": "Coupon Support",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "returnNo": "CRR-2026-0004",
          "reason": "MetroCare Group Coupon Return Request 4",
          "refundAmount": 5000,
          "title": "Coupon POS Order"
        },
        {
          "returnRequestCode": "CRR-2026-0005",
          "name": "Kabir Singh",
          "category": "Coupon Operations",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "returnNo": "CRR-2026-0005",
          "reason": "Sunrise Associates Coupon Return Request 5",
          "refundAmount": 6250,
          "title": "Coupon Catalog Product"
        },
        {
          "returnRequestCode": "CRR-2026-0006",
          "name": "Isha Nair",
          "category": "Coupon Service",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "returnNo": "CRR-2026-0006",
          "reason": "Vertex Admin Office Coupon Return Request 6",
          "refundAmount": 7500,
          "title": "Coupon Discount Campaign"
        }
      ]
    }
  ],
  "workflows": [
    {
      "name": "ProcessOrder",
      "label": "Process Order",
      "description": "Process Order for coupon management with clear steps, ownership, and audit-ready status updates.",
      "route": "/coupon-workflows/process-order",
      "steps": [
        "Select Customer",
        "Add Products",
        "Apply Discount",
        "Complete Payment"
      ],
      "actions": [
        "Select Customer",
        "Add Products",
        "Apply Discount",
        "Complete Payment"
      ],
      "serviceMethod": "processOrder",
      "pluginHook": "generateWorkflowActions"
    },
    {
      "name": "HandleReturn",
      "label": "Handle Return",
      "description": "Handle Return for coupon management with clear steps, ownership, and audit-ready status updates.",
      "route": "/coupon-workflows/handle-return",
      "steps": [
        "Find Order",
        "Capture Reason",
        "Approve Refund",
        "Restock Product"
      ],
      "actions": [
        "Find Order",
        "Capture Reason",
        "Approve Refund",
        "Restock Product"
      ],
      "serviceMethod": "handleReturn",
      "pluginHook": "generateWorkflowActions"
    },
    {
      "name": "UpdateStoreOffer",
      "label": "Update Store Offer",
      "description": "Update Store Offer for coupon management with clear steps, ownership, and audit-ready status updates.",
      "route": "/coupon-workflows/update-store-offer",
      "steps": [
        "Select Products",
        "Set Discount",
        "Approve Campaign",
        "Publish Offer"
      ],
      "actions": [
        "Select Products",
        "Set Discount",
        "Approve Campaign",
        "Publish Offer"
      ],
      "serviceMethod": "updateStoreOffer",
      "pluginHook": "generateWorkflowActions"
    }
  ],
  "pluginHooks": [
    "beforeCreateEntity",
    "afterCreateEntity",
    "calculateDerivedFields",
    "generateWorkflowActions",
    "seedDomainData"
  ],
  "theme": {
    "accent": "retail-coupon",
    "sidebarTitle": "Coupon Management for retail & store management workflows, dashboard tracking, domain records, reports, and audit history."
  },
  "themeConfig": {
    "projectName": "coupon-management-system",
    "displayName": "Coupon Management",
    "domain": "retail-coupon",
    "designTemplateId": "retail-sidebar-ops",
    "designTemplateName": "Coupon Management Sidebar Ops",
    "style": "retail-major-project",
    "styleDescription": "Coupon Management layout with retail-vector visuals and domain-specific controls.",
    "colors": {
      "primary": "#c2410c",
      "accent": "#2563eb",
      "background": "#fff7ed",
      "surface": "#ffffff",
      "muted": "#fed7aa",
      "text": "#111827"
    },
    "radius": "10px",
    "density": "comfortable",
    "vector": "retail-vector",
    "vectorFamily": "retail-coupon",
    "illustration": {
      "title": "Coupon Management visual",
      "motifs": [
        "Coupon Products",
        "Coupon Customers",
        "Coupon Orders",
        "Coupon Payments"
      ]
    },
    "sidebarVariant": "sidebar-ops",
    "cardStyle": "insight-panel",
    "layout": {
      "variant": "sidebar-ops"
    }
  },
  "dashboardTitle": "Coupon Management Command Center",
  "dashboardIntro": "Coupon Management shows coupon products, coupon customers, coupon orders, coupon payments, workflows, alerts, and reports.",
  "workflowPanelTitle": "Coupon Management Workflow Board",
  "tableSearchPlaceholder": "Search coupon products, coupon customers, coupon orders...",
  "emptyState": "No coupon products found for this filter.",
  "navigationLabels": [
    {
      "to": "/dashboard",
      "label": "Dashboard",
      "icon": "ShoppingCart",
      "group": "Store Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/coupon-products",
      "label": "Coupon Products",
      "icon": "Package",
      "group": "Store Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/coupon-customers",
      "label": "Coupon Customers",
      "icon": "Users",
      "group": "Store Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/coupon-orders",
      "label": "Coupon Orders",
      "icon": "ShoppingCart",
      "group": "Store Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/coupon-payments",
      "label": "Coupon Payments",
      "icon": "CreditCard",
      "group": "Store Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/coupon-return-requests",
      "label": "Coupon Return Requests",
      "icon": "RotateCcw",
      "group": "Store Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/coupon-workflows/process-order",
      "label": "Process Order",
      "icon": "ShoppingBag",
      "group": "Store Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/coupon-workflows/handle-return",
      "label": "Handle Return",
      "icon": "ShoppingBag",
      "group": "Store Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/coupon-workflows/update-store-offer",
      "label": "Update Store Offer",
      "icon": "ShoppingBag",
      "group": "Store Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/reports",
      "label": "Reports",
      "icon": "BadgePercent",
      "group": "Store Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/audit-logs",
      "label": "Audit Trail",
      "icon": "History",
      "group": "Store Operations",
      "roles": [
        "admin",
        "operator"
      ]
    }
  ],
  "dashboardCards": [
    {
      "key": "domain:CouponProduct",
      "title": "Total Orders",
      "helper": "count metric from CouponProduct",
      "sourceEntity": "CouponProduct",
      "metric": "count",
      "value": "23"
    },
    {
      "key": "domain:CouponCustomer",
      "title": "Sales Revenue",
      "helper": "pendingCount metric from CouponCustomer",
      "sourceEntity": "CouponCustomer",
      "metric": "pendingCount",
      "value": "41"
    },
    {
      "key": "domain:CouponOrder",
      "title": "Pending Returns",
      "helper": "sumValue metric from CouponOrder",
      "sourceEntity": "CouponOrder",
      "metric": "sumValue",
      "value": "20"
    },
    {
      "key": "domain:CouponPayment",
      "title": "Active Customers",
      "helper": "todayCount metric from CouponPayment",
      "sourceEntity": "CouponPayment",
      "metric": "todayCount",
      "value": "32"
    }
  ],
  "domainModules": [
    {
      "title": "Coupon Products",
      "description": "Coupon Products module with Coupon Product Code, Coupon Product Name, Coupon Category, Retail & Store Management Owner.",
      "metric": "21",
      "tone": "blue"
    },
    {
      "title": "Coupon Customers",
      "description": "Coupon Customers module with Coupon Customer Code, Coupon Customer Name, Coupon Category, Retail & Store Management Owner.",
      "metric": "16",
      "tone": "emerald"
    },
    {
      "title": "Coupon Orders",
      "description": "Coupon Orders module with Coupon Order Code, Coupon Order Name, Coupon Category, Retail & Store Management Owner.",
      "metric": "10",
      "tone": "amber"
    },
    {
      "title": "Coupon Payments",
      "description": "Coupon Payments module with Coupon Payment Code, Coupon Payment Name, Coupon Category, Retail & Store Management Owner.",
      "metric": "24",
      "tone": "rose"
    },
    {
      "title": "Coupon Return Requests",
      "description": "Coupon Return Requests module with Coupon ReturnRequest Code, Coupon ReturnRequest Name, Coupon Category, Retail & Store Management Owner.",
      "metric": "39",
      "tone": "violet"
    }
  ],
  "workflowSteps": [
    "Select Customer",
    "Add Products",
    "Apply Discount",
    "Complete Payment"
  ],
  "quickActions": [
    "Process Order",
    "Handle Return",
    "Update Store Offer"
  ],
  "insightPanels": [
    {
      "title": "Process Order",
      "value": "14",
      "description": "Process Order for coupon management with clear steps, ownership, and audit-ready status updates."
    },
    {
      "title": "Handle Return",
      "value": "20",
      "description": "Handle Return for coupon management with clear steps, ownership, and audit-ready status updates."
    },
    {
      "title": "Update Store Offer",
      "value": "19",
      "description": "Update Store Offer for coupon management with clear steps, ownership, and audit-ready status updates."
    }
  ],
  "formSchema": [
    {
      "name": "productCode",
      "label": "Coupon Product Code",
      "type": "string",
      "required": true,
      "table": true,
      "form": true,
      "unique": true
    },
    {
      "name": "name",
      "label": "Coupon Product Name",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "category",
      "label": "Coupon Category",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "ownerName",
      "label": "Retail & Store Management Owner",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "status",
      "label": "Coupon Product Status",
      "type": "select",
      "required": true,
      "table": true,
      "form": true,
      "options": [
        "Active",
        "Pending Review",
        "Approved",
        "Closed"
      ]
    },
    {
      "name": "sku",
      "label": "Coupon SKU Code",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "price",
      "label": "Coupon Price",
      "type": "number",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "stock",
      "label": "Coupon Stock",
      "type": "number",
      "required": true,
      "table": true,
      "form": true
    }
  ],
  "recordPage": {
    "entityName": "CouponProduct",
    "title": "Coupon Products",
    "route": "/coupon-products",
    "createAction": "Add Coupon Product",
    "intro": "Coupon Management uses coupon products to handle coupon operations with domain-specific tracking.",
    "searchPlaceholder": "Search coupon products by code, name, category, owner, or status...",
    "emptyState": "No coupon products have been added yet.",
    "fields": [
      {
        "name": "productCode",
        "label": "Coupon Product Code",
        "type": "string",
        "required": true,
        "table": true,
        "form": true,
        "unique": true
      },
      {
        "name": "name",
        "label": "Coupon Product Name",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "category",
        "label": "Coupon Category",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "ownerName",
        "label": "Retail & Store Management Owner",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "status",
        "label": "Coupon Product Status",
        "type": "select",
        "required": true,
        "table": true,
        "form": true,
        "options": [
          "Active",
          "Pending Review",
          "Approved",
          "Closed"
        ]
      },
      {
        "name": "sku",
        "label": "Coupon SKU Code",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "price",
        "label": "Coupon Price",
        "type": "number",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "stock",
        "label": "Coupon Stock",
        "type": "number",
        "required": true,
        "table": true,
        "form": true
      }
    ],
    "columns": [
      {
        "key": "productCode",
        "label": "Coupon Product Code"
      },
      {
        "key": "name",
        "label": "Coupon Product Name"
      },
      {
        "key": "category",
        "label": "Coupon Category"
      },
      {
        "key": "ownerName",
        "label": "Retail & Store Management Owner"
      },
      {
        "key": "status",
        "label": "Coupon Product Status"
      },
      {
        "key": "sku",
        "label": "Coupon SKU Code"
      },
      {
        "key": "price",
        "label": "Coupon Price"
      },
      {
        "key": "stock",
        "label": "Coupon Stock"
      }
    ]
  },
  "transactionPage": {
    "entityName": "CouponCustomer",
    "title": "Coupon Customers",
    "route": "/coupon-customers",
    "createAction": "Manage Coupon Customer",
    "intro": "Coupon Management uses coupon customers to handle coupon operations with domain-specific tracking.",
    "searchPlaceholder": "Search coupon customers by code, name, category, owner, or status...",
    "emptyState": "No coupon customers have been added yet.",
    "fields": [
      {
        "name": "customerCode",
        "label": "Coupon Customer Code",
        "type": "string",
        "required": true,
        "table": true,
        "form": true,
        "unique": true
      },
      {
        "name": "name",
        "label": "Coupon Customer Name",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "category",
        "label": "Coupon Category",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "ownerName",
        "label": "Retail & Store Management Owner",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "status",
        "label": "Coupon Customer Status",
        "type": "select",
        "required": true,
        "table": true,
        "form": true,
        "options": [
          "Active",
          "Pending Review",
          "Approved",
          "Closed"
        ]
      },
      {
        "name": "customerCode",
        "label": "Coupon Customer Code",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "phone",
        "label": "Coupon Phone Number",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "loyaltyPoints",
        "label": "Coupon Loyalty Points",
        "type": "number",
        "required": true,
        "table": true,
        "form": true
      }
    ],
    "columns": [
      {
        "key": "customerCode",
        "label": "Coupon Customer Code"
      },
      {
        "key": "name",
        "label": "Coupon Customer Name"
      },
      {
        "key": "category",
        "label": "Coupon Category"
      },
      {
        "key": "ownerName",
        "label": "Retail & Store Management Owner"
      },
      {
        "key": "status",
        "label": "Coupon Customer Status"
      },
      {
        "key": "customerCode",
        "label": "Coupon Customer Code"
      },
      {
        "key": "phone",
        "label": "Coupon Phone Number"
      },
      {
        "key": "loyaltyPoints",
        "label": "Coupon Loyalty Points"
      }
    ]
  },
  "entityPages": {
    "CouponProduct": {
      "entityName": "CouponProduct",
      "title": "Coupon Products",
      "route": "/coupon-products",
      "createAction": "Add Coupon Product",
      "intro": "Coupon Management uses coupon products to handle coupon operations with domain-specific tracking.",
      "searchPlaceholder": "Search coupon products by code, name, category, owner, or status...",
      "emptyState": "No coupon products have been added yet.",
      "fields": [
        {
          "name": "productCode",
          "label": "Coupon Product Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Coupon Product Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Coupon Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Retail & Store Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Coupon Product Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "sku",
          "label": "Coupon SKU Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "price",
          "label": "Coupon Price",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "stock",
          "label": "Coupon Stock",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "columns": [
        {
          "key": "productCode",
          "label": "Coupon Product Code"
        },
        {
          "key": "name",
          "label": "Coupon Product Name"
        },
        {
          "key": "category",
          "label": "Coupon Category"
        },
        {
          "key": "ownerName",
          "label": "Retail & Store Management Owner"
        },
        {
          "key": "status",
          "label": "Coupon Product Status"
        },
        {
          "key": "sku",
          "label": "Coupon SKU Code"
        },
        {
          "key": "price",
          "label": "Coupon Price"
        },
        {
          "key": "stock",
          "label": "Coupon Stock"
        }
      ]
    },
    "CouponCustomer": {
      "entityName": "CouponCustomer",
      "title": "Coupon Customers",
      "route": "/coupon-customers",
      "createAction": "Manage Coupon Customer",
      "intro": "Coupon Management uses coupon customers to handle coupon operations with domain-specific tracking.",
      "searchPlaceholder": "Search coupon customers by code, name, category, owner, or status...",
      "emptyState": "No coupon customers have been added yet.",
      "fields": [
        {
          "name": "customerCode",
          "label": "Coupon Customer Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Coupon Customer Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Coupon Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Retail & Store Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Coupon Customer Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "customerCode",
          "label": "Coupon Customer Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "phone",
          "label": "Coupon Phone Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "loyaltyPoints",
          "label": "Coupon Loyalty Points",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "columns": [
        {
          "key": "customerCode",
          "label": "Coupon Customer Code"
        },
        {
          "key": "name",
          "label": "Coupon Customer Name"
        },
        {
          "key": "category",
          "label": "Coupon Category"
        },
        {
          "key": "ownerName",
          "label": "Retail & Store Management Owner"
        },
        {
          "key": "status",
          "label": "Coupon Customer Status"
        },
        {
          "key": "customerCode",
          "label": "Coupon Customer Code"
        },
        {
          "key": "phone",
          "label": "Coupon Phone Number"
        },
        {
          "key": "loyaltyPoints",
          "label": "Coupon Loyalty Points"
        }
      ]
    },
    "CouponOrder": {
      "entityName": "CouponOrder",
      "title": "Coupon Orders",
      "route": "/coupon-orders",
      "createAction": "Manage Coupon Order",
      "intro": "Coupon Management uses coupon orders to handle coupon operations with domain-specific tracking.",
      "searchPlaceholder": "Search coupon orders by code, name, category, owner, or status...",
      "emptyState": "No coupon orders have been added yet.",
      "fields": [
        {
          "name": "orderCode",
          "label": "Coupon Order Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Coupon Order Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Coupon Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Retail & Store Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Coupon Order Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "orderNo",
          "label": "Coupon Order Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "orderDate",
          "label": "Coupon Order Date",
          "type": "date",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "orderValue",
          "label": "Coupon Order Value",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "columns": [
        {
          "key": "orderCode",
          "label": "Coupon Order Code"
        },
        {
          "key": "name",
          "label": "Coupon Order Name"
        },
        {
          "key": "category",
          "label": "Coupon Category"
        },
        {
          "key": "ownerName",
          "label": "Retail & Store Management Owner"
        },
        {
          "key": "status",
          "label": "Coupon Order Status"
        },
        {
          "key": "orderNo",
          "label": "Coupon Order Number"
        },
        {
          "key": "orderDate",
          "label": "Coupon Order Date"
        },
        {
          "key": "orderValue",
          "label": "Coupon Order Value"
        }
      ]
    },
    "CouponPayment": {
      "entityName": "CouponPayment",
      "title": "Coupon Payments",
      "route": "/coupon-payments",
      "createAction": "Manage Coupon Payment",
      "intro": "Coupon Management uses coupon payments to handle coupon operations with domain-specific tracking.",
      "searchPlaceholder": "Search coupon payments by code, name, category, owner, or status...",
      "emptyState": "No coupon payments have been added yet.",
      "fields": [
        {
          "name": "paymentCode",
          "label": "Coupon Payment Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Coupon Payment Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Coupon Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Retail & Store Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Coupon Payment Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "paymentNo",
          "label": "Coupon Payment Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "paymentMethod",
          "label": "Coupon Payment Method",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "paymentStatus",
          "label": "Coupon Payment Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        }
      ],
      "columns": [
        {
          "key": "paymentCode",
          "label": "Coupon Payment Code"
        },
        {
          "key": "name",
          "label": "Coupon Payment Name"
        },
        {
          "key": "category",
          "label": "Coupon Category"
        },
        {
          "key": "ownerName",
          "label": "Retail & Store Management Owner"
        },
        {
          "key": "status",
          "label": "Coupon Payment Status"
        },
        {
          "key": "paymentNo",
          "label": "Coupon Payment Number"
        },
        {
          "key": "paymentMethod",
          "label": "Coupon Payment Method"
        },
        {
          "key": "paymentStatus",
          "label": "Coupon Payment Status"
        }
      ]
    },
    "CouponReturnRequest": {
      "entityName": "CouponReturnRequest",
      "title": "Coupon Return Requests",
      "route": "/coupon-return-requests",
      "createAction": "Manage Coupon ReturnRequest",
      "intro": "Coupon Management uses coupon return requests to handle coupon operations with domain-specific tracking.",
      "searchPlaceholder": "Search coupon return requests by code, name, category, owner, or status...",
      "emptyState": "No coupon return requests have been added yet.",
      "fields": [
        {
          "name": "returnRequestCode",
          "label": "Coupon ReturnRequest Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Coupon ReturnRequest Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Coupon Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Retail & Store Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Coupon ReturnRequest Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "returnNo",
          "label": "Coupon Return Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "reason",
          "label": "Coupon Return Reason",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "refundAmount",
          "label": "Coupon Refund Amount",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "columns": [
        {
          "key": "returnRequestCode",
          "label": "Coupon ReturnRequest Code"
        },
        {
          "key": "name",
          "label": "Coupon ReturnRequest Name"
        },
        {
          "key": "category",
          "label": "Coupon Category"
        },
        {
          "key": "ownerName",
          "label": "Retail & Store Management Owner"
        },
        {
          "key": "status",
          "label": "Coupon ReturnRequest Status"
        },
        {
          "key": "returnNo",
          "label": "Coupon Return Number"
        },
        {
          "key": "reason",
          "label": "Coupon Return Reason"
        },
        {
          "key": "refundAmount",
          "label": "Coupon Refund Amount"
        }
      ]
    }
  },
  "reportSections": [
    {
      "heading": "Project Overview",
      "description": "A student-ready coupon management generated from the management template with domain modules, seed data, reports, Swagger docs, Docker support, screenshots, viva questions, PPT content, and submission documentation."
    },
    {
      "heading": "Demo Use Cases",
      "description": "Manage coupon products for Coupon Management, Track coupon customers and operational ownership, Run process order workflow, Generate coupon reports and audit history"
    },
    {
      "heading": "Learning Outcomes",
      "description": "Coupon Management domain modelling, Retail & Store Management CRUD and dashboard design, Coupon workflow automation, Student-ready documentation, screenshots, and Docker deployment"
    }
  ],
  "docs": {
    "problemStatement": "Coupon Management needs a focused system for coupon products, coupon customers, coupon orders, coupon payments, workflows, reports, and audit visibility instead of manual spreadsheets.",
    "learningOutcomes": [
      "Coupon Management domain modelling",
      "Retail & Store Management CRUD and dashboard design",
      "Coupon workflow automation",
      "Student-ready documentation, screenshots, and Docker deployment"
    ]
  },
  "frontendType": "html-tailwind",
  "frontendName": "HTML + Tailwind",
  "frontendMode": "pure-html"
};

window.API_URL = 'http://localhost:18080/api';
