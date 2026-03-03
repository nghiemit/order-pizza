import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './App.css'
import { Applayout } from './ui/Applayout'
import { Home } from './ui/Home'
import { loader, Menu } from './features/menu/Menu'
function App() {

  const router = createBrowserRouter([
    {
      element:<Applayout />,
      path:"/",
      errorElement:<h1>errorElement</h1>,
      children:[
        {
          element:(<Home />),
          path:"/"
        },
        {
          element:(<Menu />),
          path:"menu",
          loader:loader
        },
        {
          element:<h2>cart</h2>,
          path:"cart"
        }
      ]
    }
  ])

  return <RouterProvider router={router} />
}

export default App
