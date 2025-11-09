# Hiring Fullstack Todo App - Backend (Express.js)

This is the **backend** for the Hiring Fullstack Todo App. Built with **Express.js**, **MongoDB**, and **Mongoose**, it provides a RESTful API for managing todos, supporting full CRUD functionality.

---

## Features

- **Get Todos** – Fetch all todos, sorted by creation date.  
- **Create Todo** – Add a new todo with title and description.  
- **Update Todo** – Edit the title or description of an existing todo.  
- **Toggle Todo** – Mark a todo as done or undone.  
- **Delete Todo** – Remove a todo from the database.  
- **Error Handling** – Returns appropriate status codes and error messages.  

---

## Project Structure

- **/controller** - Controller logic for CRUD operations
- **/models** - Mongoose models (Todo model)
- **/routes** - Express route definitions
- **server.js** - Entry point of the server

---

## Tech Stack

- [Node.js](https://nodejs.org/) – JavaScript runtime  
- [Express.js](https://expressjs.com/) – Web framework for Node.js  
- [MongoDB](https://www.mongodb.com/) – NoSQL database  
- [Mongoose](https://mongoosejs.com/) – ODM for MongoDB

---

## Getting Started

### Prerequisites

- Node.js >= 18  
- npm or yarn  
- MongoDB instance running (local or cloud, e.g., MongoDB Atlas)  

---

### Installation

1. Clone the repository:

```bash
git clone <backend-repo-url>
cd hiring-fullstack-todo-backend
```

### Environment Variables

1. Duplicate the `.env.example` file in the project root, and update the the MONGO_URI with your mongo url

```bash
cp .env.example .env
```

### Assumptions & Limitations

- No authentication; all endpoints are public.
- No pagination; all todos are returned in a single response.
