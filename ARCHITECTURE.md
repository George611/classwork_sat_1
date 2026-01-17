# 🏗️ Master Application Blueprint

This document outlines the architectural flow and implementation plan for the **Homework Project**. The system is built on a **Feature-Based Modular Architecture** with a strict unidirectional request flow.

---

## 🚀 1. The Master Request Flow
Every API request follows this exact sequence. No layers are skipped.

1.  **Request**: Client sends a request (JSON payload + Headers).
2.  **Validation Middleware**: 🛡️ **Stage 1 Gatekeeper.** Validates the structure and data types using `Joi`. (Returns `400` if invalid).
3.  **Auth Middleware (Guard)**: 🔑 **Stage 2 Gatekeeper.** Verifies the JWT token and user identity. (Returns `302` or `401` if missing/invalid).
4.  **Controller**: 🎮 **Command Center.** Orchestrates the HTTP response and extracts data from the request.
5.  **Service**: ⚙️ **Business Logic.** The "brain" of the application. Transforms data and handles complex operations.
6.  **Repository**: 💾 **Data Access Layer.** Encapsulates all interactions with the Database (Sequelize/MySQL).
7.  **Model/Domain**: 🏢 **Single Source of Truth.** Represents the database schema and entity logic.
8.  **Response**: Client receives the result (JSON).

---

## 📂 2. Implementation Plan & Folder Structure

### **A. Core Configuration (`src/`)**
- `server.js`: **Entry Point.** Boots the environment, connects the database, and starts the listener.
- `app.js`: **Express Config.** Sets up global middlewares (Audit, CORS, JSON) and registers documentation paths (`/api-docs`).
- `routes.js`: **API Registry.** The high-level map of all module routes.

### **B. Feature Modules (`src/modules/`)**
Each feature (User, Auth, Demo) is self-contained.
- `*.routes.js`: Maps endpoints to controller functions + applies specific middlewares (Validation, Guard).
- `*.controller.js`: Handles `req` and `res`. Never speaks directly to the database.
- `*.service.js`: Contains business logic. Can call multiple repositories or other services.
- `*.repository.js`: Where all `.findAll()`, `.create()`, and SQL-like logic lives.
- `*.model.js`: Database schema definition (Sequelize).
- `*.validation.js`: Schema validation rules (Joi).

### **C. Shared Resources**
- `middlewares/`: Global gatekeepers (`auth.middleware.js`, `error.middleware.js`).
- `utils/`: Reusable helpers (`logger.js`, `constants.js`, `crypto.js`).
- `config/`: Environment variables and tool setup (`db.js`, `swagger.js`).

---

## 🛠️ 3. Execution Status

| Layer | Status | Responsibility |
| :--- | :--- | :--- |
| **Validation** | ✅ Configured | `src/modules/user/user.validation.js` |
| **Auth Guard** | ✅ Configured | `src/middlewares/auth.middleware.js` |
| **Controllers** | ✅ Implemented | Handling user, auth, and demo logic. |
| **Services** | ✅ Implemented | Bridging controllers and repositories. |
| **Repositories** | ✅ Implemented | Encapsulating Sequelize model calls. |
| **Logs/Audit** | ✅ Configured | Global audit middleware and Winston logging. |
| **Swagger** | ✅ Configured | Auto-generating docs from modular paths. |

---

## 📝 4. Development Rules
1.  **No Direct Model Access**: Services and Controllers must **never** call `User.create()`. They must use `userRepository.create()`.
2.  **Early Returns**: Always return errors as early as possible (Validation first).
3.  **Audit Context**: Every write operation should use the `req.audit` context (populated in `app.js`).
4.  **Feature Locality**: Keep related code together. If adding a "Product" feature, create `src/modules/product/`.

---

*This blueprint ensures the application remains scalable, testable, and highly organized.*
