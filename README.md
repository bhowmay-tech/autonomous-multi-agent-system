# Autonomous Multi-Agent Task Automation System

![Autonomous Multi-Agent Task Automation System Preview](./assets/preview.svg)

> **Agentic AI (MAJOR PROJECT 01)** · Part of the [BHOWMAVERSE](https://github.com/bhowmay-tech/bhowmaverse) Project Ecosystem by **Gagan Sai Sarva Bhowma**.

## Problem Statement

Single monolithic prompts break down on multi-step engineering goals requiring planning, research, design, execution, and verification.

## Solution

Decomposes any high-level objective into a directed acyclic graph (DAG) of dependent tasks, runs topological execution across specialized agent roles with retries and state tracking, and synthesizes a complete verified execution trace.

## Key Features

- Topological DAG dependency planner & cycle guard
- 5 specialized agents (Planner, Researcher, Architect, Builder, Reviewer)
- Per-step state machine (queued → running → verified)
- Structured artifact passing between dependent tasks
- Interactive execution trace waterfall UI

## Architecture

```mermaid
flowchart LR
  UI["Interactive Web UI (HTML/CSS/JS)"] --> API["Node.js REST API (server.mjs)"]
  API --> ENGINE["Core Engine (src/engine.mjs)"]
  ENGINE --> DEMO["Deterministic Local Demo / Algorithmic Mode"]
  ENGINE -. Optional env key .-> EXT["External AI API (Optional)"]
```

See [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md) for module responsibilities and extension points.

## Tech Stack

- **Node.js**
- **DAG Orchestration**
- **Multi-Agent Architecture**
- **REST API**
- **HTML/CSS/JS**

## Getting Started

### Prerequisites
- Node.js **18+** (zero external npm install required — runs natively using Node built-ins)

### Installation & Run

```bash
git clone https://github.com/bhowmay-tech/autonomous-multi-agent-system.git
cd autonomous-multi-agent-system
cp .env.example .env   # optional — demo/algorithmic mode works out of the box
npm start
```

Open **http://localhost:4201** in your browser.

### Run Automated Tests

```bash
npm test
```

## Environment Variables (Optional)

| Variable | Description | Default |
|---|---|---|
| `PORT` | HTTP server port | `4201` |
| `AI_API_KEY` | Optional external AI API key for enhanced synthesis | _(not set — local engine active)_ |

> Never commit `.env` files or API keys.

## License

MIT License — see [LICENSE](./LICENSE).
