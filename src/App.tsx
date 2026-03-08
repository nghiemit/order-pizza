import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './App.css'
import { Applayout } from './ui/Applayout'
import { Home } from './ui/Home'
import { loader, Menu } from './features/menu/Menu'
import Cart from './features/cart/Cart'
import CreateOrder from './features/order/CreateOrder'
import PageOrder,{ orderLoader} from "./features/order/PageOrder";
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
          element:(<Cart />),
          path:"cart"
        },
         {
          element:(<CreateOrder />),
          path:"/order/new"
        },
         {
          element:(<PageOrder />),
          path:"/order/:orderId",
          loader:orderLoader
        }
      ]
    }
  ])

  return <RouterProvider router={router} />
}

export default App
