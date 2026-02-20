import { Link } from "react-router-dom"

const ProductoCard = ({ product }) => {
  return (
    <Link to={`/productos/${product.id}`}>
      <div className="rounded-xl bg-white shadow-lg p-5 flex flex-col items-center gap-2 hover:scale-105 transition">
        <img
          src={product.image}
          alt={product.title}
          className="w-35 h-35 object-contain"
        />

        <span className="text-gray-300">#{product.id}</span>

        <h2 className="font-bold text-center text-sm">
          {product.title}
        </h2>

        <button className="bg-indigo-600 text-white px-6 py-2 rounded-full uppercase">
          $ {product.price}
        </button>
      </div>
    </Link>
  )
}

export default ProductoCard