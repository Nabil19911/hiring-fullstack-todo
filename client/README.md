# Hiring Fullstack Todo App - Frontend

This is the **frontend** for the Hiring Fullstack Todo App, built with **Next.js**, **TailwindCSS**, **React Hook Form**, **Yup**, and **React Toastify**. It allows users to manage tasks with full CRUD functionality, including filtering, toggling completion, and providing user-friendly notifications.

---

## Demo

![Todo App Screenshot](./Screenshot 2025-11-09.png)  
*(Add a screenshot of your app here)*

---

## Features

- **Add Todos** – Create a new task with a title and description.  
- **Edit Todos** – Update task title or description using a modal form.  
- **Delete Todos** – Delete a task with confirmation modal.  
- **Toggle Completion** – Mark tasks as done or undone.  
- **Filter Tasks** – View All, Active, or Completed tasks.  
- **Form Validation** – Input validation with **React Hook Form** and **Yup**.  
- **Loading States** – Skeletons while fetching tasks and loading indicators during actions.  
- **Notifications** – Success, error, and warning notifications with **React Toastify**.  
- **Responsive UI** – Fully responsive and mobile-friendly layout with **TailwindCSS**.

---

## Project Structure

- **/app** - Next.js pages or app directory
- **/components** - Reusable components (TodoItem, TodoInput, Banner, Modal, etc.)
- **/hooks** - Custom hooks (useTodos)
- **/types** - TypeScript types
- **/utils** - Utilities (API calls, className helper, etc.)
- **/validation** - Yup validation schemas
- **/public** - Static assets (images, icons)

## Tech Stack

- [Next.js](https://nextjs.org/) – React framework for server-rendered applications  
- [React](https://reactjs.org/) – Frontend UI library  
- [TailwindCSS](https://tailwindcss.com/) – Utility-first CSS framework  
- [React Hook Form](https://react-hook-form.com/) – Form handling  
- [Yup](https://github.com/jquense/yup) – Schema-based validation  
- [React Toastify](https://fkhadra.github.io/react-toastify/) – Toast notifications  

---

## Getting Started

### Prerequisites

- Node.js >= 18  
- npm
- Backend API running (REST API for `/api/todos`)  

---

### Installation

1. Clone the repository:

```bash
git clone <frontend-repo-url>
cd hiring-fullstack-todo-frontend
```

### Environment Variables

1. Duplicate the `.env.example` file in the project root:

```bash
cp .env.example .env
```

