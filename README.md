# Baraka MS

This is a Next.js application for Baraka Management System, built using Firebase Studio.

## Getting Started

To run this application on your local machine, you'll need to have Node.js and npm installed.

### 1. Install Dependencies

First, install the necessary project dependencies. Open a terminal in the project's root directory and run:

```bash
npm install
```

### 2. Run the Development Servers

This project uses both Next.js for the frontend and Genkit for AI functionalities. You'll need to run both development servers concurrently in two separate terminal windows.

**Terminal 1: Start the Next.js App**

```bash
npm run dev
```

This will start the main application. By default, it will be available at [http://localhost:9002](http://localhost:9002).

**Terminal 2: Start the Genkit Server**

```bash
npm run genkit:dev
```

This starts the Genkit server, which handles all the AI-related tasks for the application.

Once both servers are running, you can open your browser to `http://localhost:9002` to see the application in action.
