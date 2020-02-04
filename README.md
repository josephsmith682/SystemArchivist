# SystemArchivist

A comprehensive development framework for managing, testing, and synchronizing interconnected applications and data streams.

SystemArchivist is designed as a unified environment for developing complex systems, focusing on modular core logic, secure data synchronization services, detailed source tracking, and responsive user interface implementation. It acts as the backbone for interconnected applications by providing structured models, workflow managers, and robust testing harnesses.

## ✨ Features

*   **Core State Management:** Centralized core components (`app_core`, `app_model`, `variable`, `worktree_manager`) for tracking application state and operational flows.
*   **Application Synchronization:** Services dedicated to synchronizing data streams and user data (e.g., `user_data_sync_service`, `file_system_provider`).
*   **Data and Source Tracking:** Deep integration points for editing source tracking (`edit_source_tracking_impl`) and categorization of transactions and comments (`comment_thread_body`, `transaction_categorization`).
*   **API Gateway:** A defined layer for connecting internal components and managing external service interactions via a central gateway (`gateway.ts`, `panel_registry`).
*   **Responsive UI Layer:** Modular and highly flexible UI components and route definitions to build interactive dashboards and interfaces (`src/ui/*.tsx`, `src/home_page.tsx`).
*   **Extensive Testing Infrastructure:** Full integration testing coverage defined by dedicated test files and an end-to-end runner (`e2e_runner.ts`).
*   **System Configuration:** Configuration driven by structured manifest files (TOML), providing clear guidelines for rules, settings, and operational constraints (`rules_manifest.toml`, `config.toml`).

## 🚀 Getting Started

This project is structured around TypeScript development and utilizes modern build tools defined by `pyproject.toml`.

### Prerequisites

*   Node.js
*   npm or yarn (for package management)
*   A Python environment (due to `pyproject.toml` definitions)

### Installation

1.  Clone the repository:
    ```bash
    git clone https://github.com/josephsmith682/SystemArchivist.git
    cd SystemArchivist
    ```

2.  Install dependencies:
    ```bash
    npm install
    ```

3.  Set up environment variables based on `config.toml`:
    A configuration file is provided to define runtime operational parameters.

### Running Tests

The framework includes defined unit, functional, and end-to-end tests.

To execute all test suites defined within the repository:
```bash
npm run test
```

Detailed setup for end-to-end workflows can be accessed via the runner:
```bash
npm run e2e
```

## 🛠 Structure Overview

The repository is organized into logical functional layers:

*   **`src/core/`**: Contains the fundamental logical structures, business models, worktree management, variable definitions, and core system logic.
*   **`src/utils/`**: Houses reusable helper functions for data processing, transcription, and formatting (e.g., `background_summarizer`, `html_analyzer`).
*   **`src/api/`**: Implements services and middleware for external and internal communication (e.g., user data sync, gateway, panel registry).
*   **`src/db/`**: Defines adapters for data persistence and storage mechanisms (e.g., library storage adapter).
*   **`src/ui/`**: Responsible for managing the front-end components, routing, and application layout (`route_page.tsx`, `drawer_components.tsx`).
*   **`tests/`**: Contains all defined testing scripts, including specific trait tests, adapter tests, and overall E2E runner scripts.
*   **`.toml`**: Configuration layer defining framework rules and settings.