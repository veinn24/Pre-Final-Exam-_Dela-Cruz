import React, { useState } from "react";
import "./App.css";

function App() {
  const [products, setProducts] = useState([
    {
      id: 1,
      name: "Laptop",
      category: "Gadgets",
      description: "Durable, affordable and has high specs.",
      specification: "Intel Core i5, 8GB RAM, 256GB SSD",
      rating: 4.8,
      price: 12200,
      quantity: 10,
      image: "/products/laptop.jpg",
    },
    {
      id: 2,
      name: "AirFlex Running Shoes",
      category: "Footwear",
      description: "Lightweight running shoes designed for comfort and support.",
      specification: "Material: Mesh, Color: Black/White, Size: 38–44",
      rating: 4.2,
      price: 2500,
      quantity: 15,
      image: "/products/shoes.jpeg",
    },
    {
      id: 3,
      name: "SonicBeats Wireless Headphones",
      category: "Electronics",
      description: "High-quality wireless headphones with deep bass and long battery life.",
      specification: "Bluetooth 5.0, Battery: 20 hours",
      rating: 4.7,
      price: 520,
      quantity: 5,
      image: "/products/headphone.jpg",
    },
    {
      id: 4,
      name: "Infinix HOT 60 Pro",
      category: "Gadgets",
      description: "Fast, affordable and has high specs.",
      specification: "Helio G200, 8GB RAM, 256GB ROM",
      rating: 4.8,
      price: 6999,
      quantity: 10,
      image: "/products/infinix hot 60 pro.webp",
    },
    {
      id: 5,
      name: "Apple Iphone 15",
      category: "Gadgets",
      description: "Flagship, High End Device.",
      specification: "Apple A16 Bionic, 6GB RAM, 512GB ROM",
      rating: 4.5,
      price: 31000,
      quantity: 8,
      image: "/products/iphone 15.AVIF",
    },
    {
      id: 5,
      name: "Davis DA36EQ2",
      category: "Instrument",
      description: "Affordable Quality Guitar.",
      specification: "Stainless Steel Fret Wires, Rosewood Fretboard and Bridge",
      rating: 4.5,
      price: 4199,
      quantity: 8,
      image: "/products/davis da36eq2.AVIF",
    },
  ]);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [bag, setBag] = useState(0);
  const [showForm, setShowForm] = useState(false);
  const [newProduct, setNewProduct] = useState({
    name: "",
    category: "",
    description: "",
    specification: "",
    rating: "",
    price: "",
    quantity: "",
    image: "",
  });

  // Compute subtotal for each product
  const computeSubtotal = (p) => p.price * p.quantity;
  const overallTotal = products.reduce(
    (sum, p) => sum + computeSubtotal(p),
    0
  );

  // Add stock
  const handleAddStock = (id) => {
    setProducts(
      products.map((p) =>
        p.id === id ? { ...p, quantity: p.quantity + 1 } : p
      )
    );
  };

  // Remove stock
  const handleRemoveStock = (id) => {
    setProducts(
      products.map((p) =>
        p.id === id && p.quantity > 0 ? { ...p, quantity: p.quantity - 1 } : p
      )
    );
  };

  // Add to bag — stock decreases
  const handleAddToBag = (id) => {
    setProducts(
      products.map((p) => {
        if (p.id === id && p.quantity > 0) {
          return { ...p, quantity: p.quantity - 1 };
        }
        return p;
      })
    );
    setBag(bag + 1);
  };

  // Add new product form
  const handleAddProduct = (e) => {
    e.preventDefault();
    for (let key in newProduct) {
      if (!newProduct[key]) {
        alert("Please fill out all fields before submitting.");
        return;
      }
    }

    const newItem = {
      ...newProduct,
      id: products.length + 1,
      price: parseFloat(newProduct.price),
      quantity: parseInt(newProduct.quantity),
    };
    setProducts([...products, newItem]);
    setNewProduct({
      name: "",
      category: "",
      description: "",
      specification: "",
      rating: "",
      price: "",
      quantity: "",
      image: "",
    });
    setShowForm(false);
  };

  // Filter + search
  const filteredProducts = products.filter(
    (p) =>
      (filter === "All" || p.category === filter) &&
      p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app">
      <header>
        <h1>MOTO ACCESSORIES</h1>
        <div className="buttons">
          <button className="new-item" onClick={() => setShowForm(!showForm)}>
            + New Item
          </button>
          <button className="bag">Bag ({bag})</button>
        </div>
      </header>

      <div className="controls">
        <input
          type="text"
          placeholder="Search accessories..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="All">All</option>
          <option value="Gadgets">Gadgets</option>
          <option value="Footwear">Footwear</option>
          <option value="Electronics">Electronics</option>
        </select>
      </div>

      {showForm && (
        <form className="add-form" onSubmit={handleAddProduct}>
          <h2>Add New Product</h2>
          <input
            type="text"
            placeholder="Product Name"
            value={newProduct.name}
            onChange={(e) =>
              setNewProduct({ ...newProduct, name: e.target.value })
            }
          />
          <input
            type="text"
            placeholder="Category"
            value={newProduct.category}
            onChange={(e) =>
              setNewProduct({ ...newProduct, category: e.target.value })
            }
          />
          <input
            type="text"
            placeholder="Description"
            value={newProduct.description}
            onChange={(e) =>
              setNewProduct({ ...newProduct, description: e.target.value })
            }
          />
          <input
            type="text"
            placeholder="Specification"
            value={newProduct.specification}
            onChange={(e) =>
              setNewProduct({ ...newProduct, specification: e.target.value })
            }
          />
          <input
            type="number"
            placeholder="Rating"
            value={newProduct.rating}
            onChange={(e) =>
              setNewProduct({ ...newProduct, rating: e.target.value })
            }
          />
          <input
            type="number"
            placeholder="Price"
            value={newProduct.price}
            onChange={(e) =>
              setNewProduct({ ...newProduct, price: e.target.value })
            }
          />
          <input
            type="number"
            placeholder="Quantity"
            value={newProduct.quantity}
            onChange={(e) =>
              setNewProduct({ ...newProduct, quantity: e.target.value })
            }
          />
          <input
            type="text"
            placeholder="Image URL"
            value={newProduct.image}
            onChange={(e) =>
              setNewProduct({ ...newProduct, image: e.target.value })
            }
          />
          <button type="submit">Add Product</button>
        </form>
      )}

      <h2>Accessories</h2>
      <p className="total">Total Value: ₱{overallTotal.toLocaleString()}</p>

      <div className="product-list">
        {filteredProducts.map((p) => (
          <div className="card" key={p.id}>
            <img src={p.image} alt={p.name} />
            <h3>{p.name}</h3>
            <p className="price">
              ₱{p.price.toLocaleString()} • {p.category}
            </p>

            <p
              className={`stock ${
                p.quantity === 0
                  ? "no-stock"
                  : p.quantity < 5
                  ? "low-stock"
                  : "in-stock"
              }`}
            >
              Stock: {p.quantity}{" "}
              {p.quantity === 0
                ? "❌ Out of Stock"
                : p.quantity < 5 && <span className="warning">⚠ Low</span>}
            </p>

            <p>Subtotal: ₱{computeSubtotal(p).toLocaleString()}</p>

            <div className="actions">
              <button onClick={() => handleAddStock(p.id)}>+Stock</button>
              <button onClick={() => handleRemoveStock(p.id)}>-Stock</button>
              <button
                className="add"
                onClick={() => handleAddToBag(p.id)}
                disabled={p.quantity === 0}
              >
                {p.quantity === 0 ? "Out of Stock" : "Add to Bag"}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
