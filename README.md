## Summary

**How this app implemented:**  
This delivers the complete frontend and backend for the Hiring Fullstack Todo App. Features include:

- CRUD functionality for todos (Create, Read, Update, Delete)  
- Filtering: All, Active, Completed  
- Toggle todo completion  
- Form validation with **React Hook Form** + **Yup**  
- Toast notifications for success and error events (**React Toastify**)  
- Loading skeletons for todos and button spinners for actions  
- Modal-based edit and delete confirmations  
- Responsive UI with **TailwindCSS**  

---

## Solution Rationale

**Key architectural and design choices:**  

- **Next.js + React**: Server-rendered pages for faster load and SEO-friendly structure.  
- **TailwindCSS**: Utility-first styling for rapid and consistent UI development.  
- **React Hook Form + Yup**: Efficient form management with schema-based validation.  
- **React Toastify**: Clean notifications for success/error/warning without custom banners.  
- **Express + MongoDB**: Lightweight backend with flexible, document-based storage.  
- **Custom hook (`useTodos`)**: Centralized state management for todos, including loading, mutation, and error handling.  
- **Skeleton loading & button spinners**: Improve user experience during asynchronous actions.  
- **Modal components**: User-friendly edit and delete workflows with confirmation.  

---

## Demo Video

> Watch the app in action:  

[![Todo App Demo]](https://www.loom.com/share/4d8bfeb92ab14aaabf2c09363fbe50eb) 

**Demo Highlights:**  
- Adding a todo  
- Editing a todo in modal  
- Deleting a todo with confirmation  
- Filtering todos (All, Active, Completed)  
- Toast notifications for actions  

---

## Code Walkthrough (5 Minutes)
[![Code Walkthrough]](https://www.loom.com/share/0e346d7bc5ec46b5a650fde9a6cac3b8)

### Frontend (Next.js)
- **/components** – Reusable UI components (`TodoItem`, `TodoInput`, `Banner`, `Modal`)  
- **/hooks/useTodos** – Centralized CRUD logic with `isLoading`, `isMutating`, `error`, and `success` handling  
- **/types** – TypeScript types for todos and forms  
- **/utils/api** – API wrapper for backend calls  
- **/validation/todoSchema** – Yup validation schema for todo forms  
- **/app** – Main page component (`TodoPage`) with todo list, filter, and input  

### Backend (Express.js)
- **/models/todoModels.js** – Mongoose schema for todos  
- **/controllers/todoController.js** – CRUD logic  
- **/routes/todos.js** – API routes (`/api/todos`)  
- **server.js** – Entry point with Express server and MongoDB connection  

### Key Features in Code
- Form validation and error handling  
- Toast notifications for success/error messages  
- Modal dialogs for edit/delete actions  
- Skeletons and loading states for better UX  
- Utility `cn` function for conditional `className` management  

---

## Setup Instructions

### Prerequisites
- Node.js >= 18  
- npm or yarn  
- MongoDB (local or Atlas)  
- Backend API running at `http://localhost:5000/api`

### Installation
1. Clone the repository:
```bash
git clone <frontend-repo-url>
cd hiring-fullstack-todo-frontend
