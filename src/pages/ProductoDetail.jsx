import { useParams, Link } from "react-router-dom"
import { useEffect, useState } from "react"
import axios from "axios"

const ProductoDetail = () => {

  const { id } = useParams()
  const [productoUnique, setProductoUnique] = useState(null)

  console.log(id)

  useEffect(() => {
    const fetchProductoUnique = async () => {
      try {
        const response = await axios.get(
          `https://fakestoreapi.com/products/${id}`
        )
        console.log(response?.data)
        setProductoUnique(response?.data)
      } catch (err) {
        console.log(err)
      }
    }

    fetchProductoUnique()
  }, [])

  return (
    <>
      <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="bg-white rounded-xl shadow-2xl p-10 w-full max-w-4xl flex flex-col gap-6">
        <div>
          <Link
            to="/productos"
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-full cursor-pointer transition"
          >
            Volver a lista de Productos
          </Link>
        </div>

        <div className="grid md:grid-cols-2 gap-10 items-center">
            <div className="flex justify-center">
                <img
                    src={productoUnique?.image}
                    alt={productoUnique?.title}
                    className="w-72 h-72 object-contain"
                />
            </div>
            <div className="flex flex-col gap-4">
                <span className="text-gray-400">
                    #{productoUnique?.id}
                </span>

                <h2 className="text-2x1 font-bold">
                    {productoUnique?.title}
                </h2>

                <p className="text-gray-600 leading-relaxed">
                    {productoUnique?.description}
                </p>

                <span className="text-3x1 font-extrabold text-green-500">
                    {`$${productoUnique?.price}`}
                </span>
            </div>
        
        
        </div>
        </div>
      </div>
    </>  
  )
}

export default ProductoDetail