import { useEffect, useState } from "react"
import ProductoCard from "../components/ProductoCard"

const Productos = () => {
  const [products, setProducts] = useState([])
  const [search, setSearch] = useState("")

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then(res => res.json())
      .then(data => setProducts(data))
  }, [])

  const filtered = products.filter(p =>
    p.title.toLowerCase().includes(search.toLowerCase())
  )

  return (
    
    <div>
      <input
        type="text"
        placeholder="Buscar producto..."
        className="border p-2 w-full mb-6"
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {filtered.map(product => (
          <ProductoCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  )
}

export default Productos