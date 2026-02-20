import { NavLink, Outlet } from "react-router-dom"

const Layout = () => {
  return (
    <div className="min-h-screen bg-gray-50 font-sans font-semibold">
      <nav className="fixed top-0 w-full bg-indigo-600 text-white">
        <div className="flex justify-between items-center px-5 py-2">
          <h1>🛒 FakeStore</h1>

          <div className="flex gap-3">
            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive
                  ? "text-yellow-300 font-extrabold underline"
                  : "text-white"
              }
            >
              Inicio
            </NavLink>

            <NavLink
              to="/productos"
              className={({ isActive }) =>
                isActive
                  ? "text-yellow-300 font-extrabold underline"
                  : "text-white"
              }
            >
              Productos
            </NavLink>
          </div>
        </div>
      </nav>

      <main className="pt-14 px-4">
        <Outlet />
      </main>
    </div>
  )
}

export default Layout