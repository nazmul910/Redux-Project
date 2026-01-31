
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './App.css'
import AppLayout from './components/AppLayout'
import HomePage from './pages/HomePage'
import DetailPage from './pages/DetailPage'
import RoadmapPage from './pages/RoadmapPage'


const router = createBrowserRouter([
      {
        path:'/',
        element: <HomePage/>
      },
      {
        path:'/feedback/:id',
        element: <DetailPage/>
      },
      {
        path:'/feedback/:id/edit',
        element: <DetailPage/>
      },
      {
        path:'/roadmap',
        element: <RoadmapPage/>
      },
      {
        path:"add",
        element:<HomePage/>
      }
])

function App() {
 
  return (
    <>
     <RouterProvider router={router}></RouterProvider>
    </>
  )
}

export default App
