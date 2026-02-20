import { createBrowserRouter } from "react-router-dom"
import Layout from "../layout/Layout"
import Home from "../pages/Home"
import Productos from "../pages/Productos"
import ProductoDetail from "../pages/ProductoDetail"

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Home />
      },
      {
        path: "/productos",
        element: <Productos />
      },
      {
        path: "/productos/:id",
        element: <ProductoDetail />
      }
    ]
  }
])