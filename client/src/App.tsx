import { RouterProvider } from 'react-router-dom'
import { Routes } from './config/router/routes'
import './App.css';

function App() {
  return (
    <RouterProvider router={Routes} />
  )
}

export default App
