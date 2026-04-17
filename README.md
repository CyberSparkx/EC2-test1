# Node.js Todo App

A basic Node.js backend with Express and EJS frontend for displaying todos.

## Setup

1. Ensure Node.js is installed.
2. In PowerShell, run `Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope Process` to allow script execution.
3. Run `npm install` to install dependencies (express, ejs).
4. Run `npm start` to start the server on port 3000.

## Routes

- `/health`: Returns JSON { "status": "ok" }
- `/todos`: Returns JSON array of 6 static todos
- `/route`: Renders EJS page displaying the todos

## Project Structure

- `server.js`: Main server file
- `views/index.ejs`: EJS template for the frontend
- `package.json`: Project dependencies# EC2-test1
