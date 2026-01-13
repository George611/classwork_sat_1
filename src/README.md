# Project Structure

This project follows a feature-based modular folder structure for better scalability and maintainability.

## Core Folders
- `config/`: Database and environment configurations.
- `middlewares/`: Global Express middlewares.
- `modules/`: Feature-based modules (e.g., user, auth, etc.).
- `utils/`: Generic helpers.
- `validations/`: Global schema validators.
- `jobs/`: Asynchronous background tasks.
- `events/`: Event-driven decoupled listeners.
- `tests/`: Unit and integration tests.
- `deployment/`: Docker, CI/CD, and Kubernetes manifests.
