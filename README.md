Online Clothing Store - Inventory Management System (Assignment 4)
 Project Overview

This project is an evolution of Assignment 3, transitioning from a basic prototype to a secure, professional RESTful API. The system manages a clothing store's inventory and customer feedback loop.

The core focus of this version is Refined Architecture (MVC), Security (Bcrypt/JWT), and Role-Based Access Control (RBAC).
Architectural Design: MVC Pattern

To ensure scalability and maintainability, the code has been decoupled into a Model-View-Controller (MVC) structure:

    Models (/models): Defines the data structure and schema logic.

        Security Note: The User model utilizes a pre-save hook to automatically hash passwords using bcrypt before they reach the database.

    Controllers (/controllers): The "brains" of the application. They handle business logic, process requests, and communicate with models.

    Routes (/routes): Defines the API entry points and maps them to specific controller functions.

    Middleware (/middleware): Intercepts requests to verify JWT tokens and check user permissions (RBAC) before allowing access to protected logic.

 Data Objects (Multi-Object CRUD)

The system manages two related entities to fulfill the requirements of a real-world application:
1. Primary Object: Product

    Purpose: Manages the clothing inventory.

    Attributes: Name, Price, Category (Men, Women, etc.), and Size.

    CRUD: Supports full Create, Read, Update, and Delete operations.

2. Secondary Object: Review

    Purpose: Allows customers to leave feedback on items.

    Relationship: Linked to the Product via a product ObjectId reference.

    CRUD: Supports full Create, Read, Update, and Delete operations.

 Authentication & RBAC Logic

Security is the cornerstone of this assignment. We implemented a tiered access system:

    Public Access: Anyone can view (GET) the product catalog and reviews.

    Protected Access (User): Registered users can post reviews but cannot modify the inventory.

    Admin Access (RBAC): Only accounts with the role: "admin" can access the POST, PUT, and DELETE endpoints for products.

Security Stack:

    Bcrypt.js: Used for one-way password hashing.

    JSON Web Tokens (JWT): Used for stateless authentication. Tokens are required in the Authorization header for all write operations.



    Postman Collection:

    !(image.png)

    !(image-1.png)

    !(image-2.png)