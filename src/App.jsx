
import { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Products from "./pages/Products";
import Categories from "./pages/Categories";
import About from "./pages/About";
import Cart from "./pages/Cart";
import Navbar from "./components/Navbar";
import products from "./data/products";
import Footer from "./components/Footer";
import Contact from "./pages/Contact";
import Register from "./pages/Register";
import Login from "./pages/Login";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
const CART_STORAGE_KEY = "mystore-cart";

// Restore and validate cart data
const getInitialCartItems = () => {
  try {
    const savedCart = localStorage.getItem(CART_STORAGE_KEY);

    if (!savedCart) {
      return [];
    }

    const parsedCart = JSON.parse(savedCart);

    if (!Array.isArray(parsedCart)) {
      return [];
    }

    const validItems = new Map();

    parsedCart.forEach((item) => {
      if (
        !item ||
        typeof item !== "object" ||
        Array.isArray(item)
      ) {
        return;
      }
      const product = products.find(
        (product) => product.id === item.product_id
      );

      if (
        !product ||
        product.stock <= 0 ||
        !Number.isInteger(item.quantity) ||
        item.quantity <= 0
      ) {
        return;
      }

      const currentQuantity =
        validItems.get(item.product_id) || 0;

      validItems.set(
        item.product_id,
        Math.min(
          currentQuantity + item.quantity,
          product.stock
        )
      );
    });

    return Array.from(validItems, ([product_id, quantity]) => ({
      product_id,
      quantity,
    }));
  } catch {
    return [];
  }
};

function App() {
  const [cartItems, setCartItems] = useState(getInitialCartItems);
  const [cartError, setCartError] = useState("");
  const [cartQuantityError, setCartQuantityError] = useState("");
  const [cartSaveStatus, setCartSaveStatus] = useState("idle");
  // Automatically save cart changes
  useEffect(() => {
    setCartSaveStatus("saving");
    try {
      localStorage.setItem(
        CART_STORAGE_KEY,
        JSON.stringify(cartItems)
      );

      setCartSaveStatus("saved");
    } catch (error) {
      console.error("Unable to save cart data:", error);
      setCartSaveStatus("error");
    }
  }, [cartItems]);

  // Total quantity for Navbar
  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // Add product to cart
  const handleAddToCart = ({ product_id, quantity }) => {
    const selectedProduct = products.find(
      (product) => product.id === product_id
    );

    if (!selectedProduct) {
      return;
    }

    const existingItem = cartItems.find(
      (item) => item.product_id === product_id
    );

    const currentQuantity = existingItem
      ? existingItem.quantity
      : 0;

    const availableStock =
      selectedProduct.stock - currentQuantity;

    if (quantity > availableStock || quantity <= 0) {
      showToast(
        "error",
        availableStock > 0
          ? `Only ${availableStock} more item(s) available.`
          : "No more stock available."
      );

      return;
    }

    if (existingItem) {
      setCartItems((prev) =>
        prev.map((item) =>
          item.product_id === product_id
            ? {
              ...item,
              quantity: item.quantity + quantity,
            }
            : item
        )
      );
    } else {
      setCartItems((prev) => [
        ...prev,
        {
          product_id,
          quantity,
        },
      ]);
    }

    showToast("success", "Product added to cart successfully!");
  };

  // Update cart quantity
  const handleUpdateQuantity = (product_id, quantity) => {
    const product = products.find(
      (item) => item.id === product_id
    );

    if (!product || product.stock <= 0) {
      return;
    }

    // Validate number
    if (!Number.isFinite(quantity)) {
      setCartQuantityError("Please enter a valid quantity.");
      return;
    }

    // Validate integer
    if (!Number.isInteger(quantity)) {
      setCartQuantityError("Please enter a whole number.");
      return;
    }

    // Validate minimum quantity
    if (quantity < 1) {
      setCartQuantityError("Quantity must be at least 1.");
      return;
    }

    // Validate available stock
    if (quantity > product.stock) {
      setCartQuantityError(
        `Only ${product.stock} items available.`
      );
      return;
    }

    // Clear error after successful validation
    setCartQuantityError("");

    setCartItems((prev) =>
      prev.map((item) =>
        item.product_id === product_id
          ? { ...item, quantity }
          : item
      )
    );
  };

  // Remove cart item
  const handleRemoveItem = (productId) => {
    setCartItems((prev) =>
      prev.filter((item) => item.product_id !== productId)
    );
  };

  // Clear cart
  const handleClearCart = () => {
    setCartItems([]);
  };

  // Accept demo checkout submission
  const handleCheckout = () => {
    setCartItems([]);

    return true;
  };

  // Toast message
  const showToast = (type, message) => {
    toast[type](message);
  };
  return (
    <>
      <Navbar cartCount={cartCount} />
      <ToastContainer position="top-right" autoClose={3000} theme="colored" />
      <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/products"
          element={
            <Products
              onAddToCart={handleAddToCart}
              showToast={showToast}
            />
          }
        />

        <Route path="/categories" element={<Categories />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact showToast={showToast} />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route
          path="/cart"
          element={
            <Cart
              cartItems={cartItems}
              cartSaveStatus={cartSaveStatus}
              cartQuantityError={cartQuantityError}
              onUpdateQuantity={handleUpdateQuantity}
              onRemoveItem={handleRemoveItem}
              onClearCart={handleClearCart}
              onCheckout={handleCheckout}
              showToast={showToast}
            />
          }
        />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
