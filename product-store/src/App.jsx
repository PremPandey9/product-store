import './App.css';
import Header from './components/Header';
import Filters from './components/Filters';
import ProductGrid from './components/ProductGrid';
import Cart from './components/Cart';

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
    try {
      const savedCart = localStorage.getItem(CART_KEY);
      return savedCart ? JSON.parse(savedCart) : [];
    } catch {
      return [];
    }
  });

  const [cartOpen, setCartOpen] = useState(false)

  
  useEffect(() => {
    async function fetchData() {
      try {
        const [productsResponse, categoriesResponse] = await Promise.all([
          fetch(PRODUCTS_URL),
          fetch(CATEGORIES_URL)
        ]);

        if (!productsResponse.ok || !categoriesResponse.ok) {
          throw new Error('Failed to load store data');
        }

        const productsData = await productsResponse.json();
        const categoriesData = await categoriesResponse.json();

        setProducts(productsData.products);
        setCategories(categoriesData);

      } catch (error) {
        setError('Could not load products. Please try again.');
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);


  
  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  }, [cart]);

  
  const visibleProducts = useMemo(() => {
    let result = [...products];

    // Search by product title
    if (search.trim()) {
      result = result.filter(product =>
        product.title.toLowerCase().includes(search.toLowerCase())
      );
    }

    // Filter by category
    if (category !== 'all') {
      result = result.filter(product =>
        product.category === category
      );
    }

    // Sort by price
    if (sort === 'low-high') {
      result.sort((a, b) => a.price - b.price);
    } else if (sort === 'high-low') {
      result.sort((a, b) => b.price - a.price);
    }

    return result;
  }, [products, search, category, sort]);


  
  function addToCart(product) {
    setCart(previousCart => {
      const existingItem = previousCart.find(
        item => item.id === product.id
      );

      if (existingItem) {
        return previousCart.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [
        ...previousCart,
        {
          id: product.id,
          title: product.title,
          price: product.price,
          thumbnail: product.thumbnail,
          quantity: 1
        }
      ];
    });
  }



  function changeQuantity(id, change) {
    setCart(previousCart =>
      previousCart
        .map(item =>
          item.id === id
            ? { ...item, quantity: item.quantity + change }
            : item
        )
        .filter(item => item.quantity > 0)
    );
  }


  
  function removeFromCart(id) {
    setCart(previousCart =>
      previousCart.filter(item => item.id !== id)
    );
  }
  
  const itemCount = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );


  if (loading) return <p>Loading products...</p>
  if (error) return <p>{error}</p>

  return (
    <div>
      <Header
  itemCount={itemCount}
  onOpenCart={() => setCartOpen(true)}
/>

<Filters
  search={search}
  setSearch={setSearch}
  category={category}
  setCategory={setCategory}
  sort={sort}
  setSort={setSort}
  categories={categories}
/>

<ProductGrid
  products={visibleProducts}
  onAdd={addToCart}
/>

{cartOpen && (
  <Cart
    items={cart}
    total={total}
    onChangeQuantity={changeQuantity}
    onRemove={removeFromCart}
    onClose={() => setCartOpen(false)}
  />
)}
    </div>
  )
}
