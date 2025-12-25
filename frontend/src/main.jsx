import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import Home from './pages/Home.jsx'
import HowItWorks from './pages/HowItWorks.jsx'
import Pricing from './pages/Pricing.jsx'
import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Posts from './pages/Posts.jsx'
import PostDetail from './pages/PostDetail.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import Admin from './pages/admin/Admin.jsx'
import AdminDashboard from './pages/admin/AdminDashboard.jsx'
import AdminPosts from './pages/admin/AdminPosts.jsx'
import NewPost from './pages/admin/NewPost.jsx'
import EditPost from './pages/admin/EditPost.jsx'
import AdminTeam from './pages/admin/AdminTeam.jsx'
import AdminContacts from './pages/admin/AdminContacts.jsx'
import AdminUsers from './pages/admin/AdminUsers.jsx'
import AdminSettings from './pages/admin/AdminSettings.jsx'
import './utils/testApi.js' // Test API connection on startup

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <Home /> },
      { path: 'how-it-works', element: <HowItWorks /> },
      { path: 'pricing', element: <Pricing /> },
              { path: 'login', element: <Login /> },
              { path: 'register', element: <Register /> },
              { 
                path: 'dashboard', 
                element: (
                  <ProtectedRoute>
                    <Dashboard />
                  </ProtectedRoute>
                ) 
              },
              { path: 'posts', element: <Posts /> },
              { path: 'posts/:id', element: <PostDetail /> },
              { 
                path: 'admin', 
                element: (
                  <ProtectedRoute>
                    <Admin />
                  </ProtectedRoute>
                ),
                children: [
                  { index: true, element: <AdminDashboard /> },
                  { path: 'posts', element: <AdminPosts /> },
                  { path: 'posts/new', element: <NewPost /> },
                  { path: 'posts/:id/edit', element: <EditPost /> },
                  { path: 'team', element: <AdminTeam /> },
                  { path: 'contacts', element: <AdminContacts /> },
                  { path: 'users', element: <AdminUsers /> },
                  { path: 'settings', element: <AdminSettings /> },
                ]
              },
    ],
  },
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
