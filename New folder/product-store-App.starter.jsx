// ArcByte task, day 5: React product store
// -----------------------------------------
// 1. Create the app:   npm create vite@latest product-store -- --template react
// 2. cd product-store && npm install && npm run dev
// 3. Replace src/App.jsx with this file, then split it into the components listed below.
//
// Data (no API key needed):
//   Products:   https://dummyjson.com/products?limit=100&select=title,price,category,thumbnail,rating
//               -> { products: [ { id, title, price, category, thumbnail, rating } ], total }
//   Categories: https://dummyjson.com/products/category-list
//               -> [ "beauty", "fragrances", ... ]
//
// Components to end up with (one file each in src/components/):
//   Header        shop name and the cart button with the number of items
//   Filters       search box, category dropdown, sort by price (low-high / high-low)
//   ProductGrid   the grid of ProductCard, or "No products match" when empty
//   ProductCard   image, title, rating, price, "Add to cart"
//   Cart          a panel: each item with - / + quantity and Remove, and the total price
//
// Rules: function components and hooks only. The cart lives in App (useState or useReducer),
// is saved to localStorage, and is loaded back when the page opens.

import { useEffect, useMemo, useState } from 'react'

const PRODUCTS_URL = 'https://dummyjson.com/products?limit=100&select=title,price,category,thumbnail,rating'
const CATEGORIES_URL = 'https://dummyjson.com/products/category-list'
const CART_KEY = 'arcbyte-store-cart'

export default function App() {
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('all')
  const [sort, setSort] = useState('none') // 'none' | 'low-high' | 'high-low'

  // Cart items: [{ id, title, price, thumbnail, quantity }]
  const [cart, setCart] = useState(() => {
    // TODO: read the saved cart from localStorage (JSON.parse), or start with []
    return []
  })
  const [cartOpen, setCartOpen] = useState(false)

  useEffect(() => {
    // TODO: fetch products and categories (Promise.all), set them, handle errors,
    // and set loading to false when done.
  }, [])

  useEffect(() => {
    // TODO: save the cart to localStorage every time it changes
  }, [cart])

  const visibleProducts = useMemo(() => {
    // TODO: filter by search (title, ignore upper/lower case) and category, then sort by price
    return products
  }, [products, search, category, sort])

  function addToCart(product) {
    // TODO: if it is already in the cart, add 1 to its quantity; otherwise add it with quantity 1
  }

  function changeQuantity(id, change) {
    // TODO: add change (+1 or -1) to the quantity; remove the item when it reaches 0
  }

  function removeFromCart(id) {
    // TODO
  }

  const itemCount = 0 // TODO: total quantity of all items
  const total = 0 // TODO: sum of price x quantity, shown with 2 decimals

  if (loading) return <p>Loading products...</p>
  if (error) return <p>{error}</p>

  return (
    <div>
      {/* TODO: <Header itemCount={itemCount} onOpenCart={() => setCartOpen(true)} /> */}
      {/* TODO: <Filters ... /> */}
      {/* TODO: <ProductGrid products={visibleProducts} onAdd={addToCart} /> */}
      {/* TODO: {cartOpen && <Cart items={cart} total={total} ... />} */}
      <p>{visibleProducts.length} products</p>
    </div>
  )
}
