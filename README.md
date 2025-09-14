The frontend is a React.js web application designed with TailwindCSS and Flowbite for a modern, responsive, and clean UI. It provides role-based access control (RBAC), ensuring different features are visible depending on the user’s role.

2.1 Authentication

Register Screen

Allows new users to sign up with email, username, password.

Password confirmation & validation included.

Login Screen

Users log in using credentials.

JWT token stored securely in localStorage.

Role Assignment

Upon login, user roles (ROLE_ADMIN, ROLE_USER) are decoded from the JWT token.

UI adapts based on role (admin vs user).

2.2 CRUD Management
Users (Admin Only)

Full CRUD operations (Create, Read, Update, Delete).

Admin can assign roles to users.

User management menu is only visible to admins.

Categories

Admin: Can create, update, and delete categories.

User: Can only view categories.

Categories appear as dropdown options when creating/editing products.

Products

Admin: Can add, edit, and remove products.

User: Can only view products.

Each product must be linked to a category.

Product form includes image upload, category selection, and description.

Role-Based UI Control

ROLE_ADMIN sees:

Dashboard with User Management, Category Management, and Product Management.

ROLE_USER sees:

Dashboard with View Categories and View Products only.

Unauthorized users are redirected to Login.


/frontend
│── /public
│   ├── index.html
│   └── favicon.ico
│
│── /src
│   │── index.js               # Entry point
│   │── App.jsx                # Main app component
│   │── index.css              # Global styles (Tailwind)
│
│── /assets                    # Images, icons, logos, etc.
│   └── delightech-logo.png
│
│── /components                # Reusable UI components
│   ├── layout/
│   │   ├── AllAboutUs.jsx
│   │   ├── Background.jsx
│   │   ├── CategoryAllCard.jsx
│   │   ├── FooterCard.jsx
│   │   ├── CategoryAllCard.jsx
│   │   ├── Layout.jsx
│   │   ├── LoginPage.jsx
│   │   ├── RegisterPage.jsx
│   │   ├── ProductAllCard.jsx
│   │   └── NavbarComponent.jsx
│
│── /context                   # React Context (Auth, Theme, etc.)
│   └── AuthContext.jsx
│
│── /pages                     # Application pages
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── Category.jsx
│   │   ├── Product.jsx
│   │   ├── Error.jsx
│   │   ├── Footer.jsx
│   │   └── Home.jsx
│
│── /routes                    # React Router setup
│   └── AppRoutes.jsx
│
│── /services                  # API services (Axios + JWT)
│   ├── categoryService.js
│   └── productService.js
│
│── /utils                     # Helper functions
│   ├── token.js               # JWT helpers (decode, validate, etc.)
│   ├── roles.js               # Role constants
│   └── validators.js          # Form validation helpers
│
│── tailwind.config.js         # Tailwind config
│── postcss.config.js          # PostCSS config
│── package.json
