# Lab 3 - Hooks, Context & Routing

**Name:** Your Name  
**Date:** 15/04/2026

## Project Description
This project is a React mini dashboard SPA built for Lab 3.  
It demonstrates React Hooks, Context API, React Router, and custom hooks.

## Implemented Features
- useEffect examples
- ThemeContext with light/dark toggle
- AuthContext with fake login/logout
- React Router multi-page navigation
- Dynamic user route with useParams
- Programmatic navigation with useNavigate
- 404 page
- Custom hooks:
  - useToggle
  - useFetch
  - useDocumentTitle
- Protected dashboard route
- Item list and item detail pages

## Optional Features Completed
- ProtectedRoute
- Theme toggle inside dashboard
- API data fetching from JSONPlaceholder

## Known Issues / Bugs
- No major bugs currently found.

## How to Run
```bash
npm install
npm install react-router-dom
npm run dev

### 3) Create `Reflection.md`
Put this inside:

```md
# Reflection - Lab 3

## 1. Hooks
useEffect can cause infinite loops when state is updated inside the effect without the correct dependency array.  
Dependency arrays help control when the effect runs.

## 2. Context
Context simplified passing shared data like theme and auth state across many components.  
Without Context, props would need to be passed through multiple levels.  
A downside is that using Context everywhere can make the app harder to manage.

## 3. Routing
React Router allows navigation between pages without full page reloads.  
It makes the app feel like a real SPA.  
useNavigate allows navigation after an action like login.

## 4. Custom Hooks
useFetch reduced duplicated fetching logic by keeping data, loading, and error handling in one place.  
useDocumentTitle can also be used in other pages like About, Login, and Dashboard.