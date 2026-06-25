# 🚀 GitHub Random Repository Finder

This project is a solution to the **GitHub Random Repository** challenge from roadmap.sh.

**Project URL:**  
https://roadmap.sh/projects/github-random-repo

**Live Demo:**  
https://git-hub-random-repository-taupe.vercel.app/

**GitHub Repository:**  
https://github.com/shubhmaheshwari27/GitHub-Random-Repository

---

# 🚀 GitHub Random Repository Finder

A React application that helps developers discover a **random public GitHub repository** based on a selected programming language.

Built with **React**, **Axios**, and the **GitHub REST API**, this project follows a clean, layered architecture by separating API communication, business logic, and UI components.

---

## 📸 Preview

> Add a screenshot of the application here.

```text
assets/preview.png
```

---

## ✨ Features

* 🎲 Fetch a random GitHub repository
* 💻 Filter repositories by programming language
* 🔄 Refresh to discover another random repository
* ⚡ Loading, Empty, Success and Error states
* 📱 Mobile-first responsive design
* 🔗 Open repositories directly on GitHub
* 🏗 Clean architecture using API and Service layers

---

## 🛠 Tech Stack

* React
* JavaScript (ES6+)
* Axios
* React Icons
* CSS3
* GitHub REST API
* Vite

---

## 📂 Folder Structure

```text
src
│
├── api
│   ├── api.js
│   ├── apiService.js
│   └── githubApi.js
│
├── services
│   └── repositoryService.js
│
├── components
│   ├── SearchBar.jsx
│   └── RepositoryCard.jsx
│
├── pages
│   └── Home.jsx
│
├── App.jsx
└── main.jsx
```

---

## 🏛 Architecture

The project follows a layered architecture to keep responsibilities separate.

```text
User
   │
   ▼
Home Page
   │
   ▼
Repository Service
   │
   ▼
GitHub API
   │
   ▼
Axios Client
   │
   ▼
GitHub REST API
```

### API Layer

Responsible for communicating with external APIs.

```text
src/api/
```

---

### Service Layer

Responsible for business logic.

Examples:

* Generate a random page number
* Select a random repository
* Process API responses

```text
src/services/
```

---

### Components

Reusable UI components.

* SearchBar
* RepositoryCard

```text
src/components/
```

---

### Pages

Responsible for managing application state and connecting the UI with services.

```text
src/pages/
```

---

## 🚀 Getting Started

Clone the repository.

```bash
git clone https://github.com/shubhmaheshwari27/GitHub-Random-Repository.git
```

Move into the project.

```bash
cd GitHub-Random-Repository
```

Install dependencies.

```bash
npm install
```

Run the development server.

```bash
npm run dev
```

Build the production version.

```bash
npm run build
```

Preview the production build.

```bash
npm run preview
```

---

## 📦 Dependencies

```bash
npm install axios
npm install react-icons
```

---

## 🌍 GitHub API

This project uses the **GitHub Search Repositories API**.

Example endpoint:

```http
GET /search/repositories
```

Example query:

```text
language:JavaScript
```

---

## 🎯 Application States

### Empty State

Displayed before a language is selected.

### Loading State

Displayed while fetching repositories.

### Success State

Displays:

* Repository name
* Description
* Primary language
* Stars
* Forks
* Open issues
* GitHub repository link

### Error State

Displayed when the GitHub API request fails.

Users can retry the request using the **Refresh** button.

---

## 📚 What I Learned

While building this project, I practiced:

* Structuring React applications using a layered architecture
* Working with REST APIs
* Axios configuration using a reusable API client
* Separating API logic from business logic
* Managing application state with React
* Handling asynchronous operations
* Building responsive user interfaces
* Error and loading state management

---

## 🚀 Future Improvements

* Search repositories by topic
* Dark mode
* Search history
* Favorites
* Infinite randomization
* GitHub OAuth authentication
* Unit testing with Jest
* TypeScript support

---

## 📄 License

This project is licensed under the MIT License.
