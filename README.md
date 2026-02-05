# DiffSense

DiffSense analyzes GitHub PR and Push diffs in real-time and delivers AI-driven insights, risk signals, and actionable feedback on code changes using Google's Gemini LLM.

## Project Overview

DiffSense automates parts of the code review process by listening to GitHub webhooks, analyzing changes with AI, and posting feedback directly back to the Pull Request.

## Web App SS
![webappss](frontend/public/diffsense-app-ss.png)


## Architecture

The system follows a microservices-inspired architecture using a message queue for asynchronous processing:

1.  **Frontend (React/Vite)**: A dashboard for users to manage their repositories and view analysis history.
2.  **Backend (Node.js/Express.js)**: API server that handles GitHub OAuth, webhooks, and repository management. It acts as a **RabbitMQ Producer**, sending diff events to the queue.
3.  **Worker (Node.js)**: An independent service that acts as a **RabbitMQ Consumer**. It picks up diff events, processes them via Gemini AI, and posts results to GitHub.
4.  **Common**: Shared database configurations (Supabase/PostgreSQL) and models used by both backend and worker.
5.  **RabbitMQ**: Orchestrates communication between the backend and workers to ensure reliability and scalability.
6.  **Gemini AI**: The LLM engine used for generating code review feedback.

---

## Directory Structure

### `[/backend]`
- **Role**: API Server & Webhook Handler.
- **Key Features**: GitHub OAuth, Webhook signature verification, RabbitMQ producer.
- **Tech**: Express, JWT, `amqplib`.

### `[/worker]`
- **Role**: AI Analysis Engine.
- **Key Features**: RabbitMQ consumer, Gemini AI integration, GitHub Comment API integration.
- **Tech**: `@google/generative-ai`, `amqplib`.

### `[/common]`
- **Role**: Shared Utilities.
- **Contents**: Database connection logic and repository models.
- **Tech**: `@supabase/supabase-js`.

### `[/frontend]`
- **Role**: User Interface.
- **Features**: Repository dashboard, profile management, auth success handling.
- **Tech**: React, Vite, Tailwind CSS, Headless UI.

---

## Getting Started

### Prerequisites
- Node.js (v18+)
- RabbitMQ server 
- Supabase account (PostgreSQL)
- Google Gemini API Key
- GitHub App credentials

### Setup

1.  **Clone the repository**:
    ```bash
    git clone https://github.com/amiruddinsiddiqui/diffsense.git
    cd diffsense
    ```

2.  **Install dependencies** in each service:
    ```bash
    cd backend && npm install
    cd ../worker && npm install
    cd ../frontend && npm install
    cd ../common && npm install
    ```

3.  **Run the application**:
    - **Backend**: `cd backend && node server.js`
    - **Worker**: `cd worker && node consumer/recieveDiff.js`
    - **Frontend**: `cd frontend && npm run dev`

---

## Tech Stack

- **Backend**: Express.js, PostgreSQL (via Supabase), JWT.
- **AI**: Google Gemini Pro.
- **Messaging**: RabbitMQ.
- **Frontend**: React, Vite, Tailwind CSS.
- **Infrastructure**: GitHub Webhooks & OAuth.
 
###### Build by Amiruddin