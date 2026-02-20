import { Link } from "react-router-dom"

const Home = () => {
  return (
    <div className="container mx-auto text-center mt-20">
    
      <h1 className="text-4xl font-bold mb-4">¡¡Bienvenido a FakeStore!!</h1>
      <p className="mb-6">Acá encontraras productos para ti</p>
      <div className="flex justify-center mb-8">
        <img
          src="https://cdn-icons-png.flaticon.com/512/4874/4874878.png"
          alt="FakeStore"
          className="w-24 mx-auto rounded-xl shadow-lg"
        />
      </div>
      <Link
        to="/productos"
        className="bg-slate-800 text-white px-6 py-2 rounded"
      >
        Ver Productos
      </Link>
    </div>
  )
}

export default Home