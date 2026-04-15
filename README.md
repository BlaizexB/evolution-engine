# Evolution Engine v2

The Evolutionary Engine v2 is an automated e-commerce brand generator and deployment system. It tracks brand "species", mutates them based on performance trends, and automatically deploys micro-stores to Vercel.

## Features
- **Trend Agent**: Fetches trending products using OpenAI.
- **Branding Agent**: Generates unique brand identities based on successful patterns.
- **Visual Agent**: Creates logos and hero images using DALL-E 3.
- **Evolution Orchestrator**: Manages the lifecycle of brand creation and deployment.
- **Vercel Integration**: Automatically deploys generated brands to Vercel using a template.

## Getting Started

### Prerequisites
- Node.js & npm
- PostgreSQL database
- OpenAI API Key
- GitHub Personal Access Token
- Vercel API Token

### Setup
1. Clone the repository.
2. Install dependencies: `npm install`
3. Set up your environment variables in a `.env` file (see `.env.example`).
4. Initialize the database: `psql -d your_db_name -f db/schema.sql`
5. Create a `micro-store-template` repository on your GitHub (see documentation).
6. Run the engine: `npm run dev`

### Dashboard
Access the evolution dashboard at `http://localhost:3000/evolution.html`.
