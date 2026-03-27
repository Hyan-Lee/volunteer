import { createBrowserRouter, Navigate } from 'react-router-dom'
import Layout from '@/pages/layout'
import Login from '@/pages/login'
import Register from '@/pages/register'
import Index from '@/pages/index'
import User from '@/pages/user'
import Active from '@/pages/active'
import Activity from '@/pages/activity'
import Reward from '@/pages/reward'
import Organization from '@/pages/organization'
import Volunt from '@/pages/volunt'
import Volunteer from '@/pages/volunteer'
import Role from '@/pages/role'
import Feedback from '@/pages/active/feedback'

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Navigate to="/index" replace />
      },
      {
        path: 'index',
        element: <Index />
      },
      {
        path: 'user',
        element: <User />
      },
      {
        path: 'active',
        element: <Active />
      },
      {
        path: 'activity',
        element: <Activity />
      },
      {
        path: 'reward',
        element: <Reward />
      },
      {
        path: 'organization',
        element: <Organization />
      },
      {
        path: 'volunt',
        element: <Volunt />
      },
      {
        path: 'volunteer',
        element: <Volunteer />
      },
      {
        path: 'role',
        element: <Role />
      },
      {
        path: 'feedback',
        element: <Feedback />
      }
    ]
  },
  {
    path: '/login',
    element: <Login />
  },
  {
    path: '/register',
    element: <Register />
  }
])

export default router
