import { useState } from "react";
import { Header } from "@/app/components/Header";
import { Hero } from "@/app/components/Hero";
import { CategorySection } from "@/app/components/CategorySection";
import { ProductGrid } from "@/app/components/ProductGrid";
import { Features } from "@/app/components/Features";
import { Footer } from "@/app/components/Footer";
import { Cart, CartItem } from "@/app/components/Cart";
import { Product } from "@/app/components/ProductCard";
import { ProductModal } from "@/app/components/ProductModal";
import { Toaster } from "@/app/components/ui/sonner";
import { toast } from "sonner";

// Mock product data
const PRODUCTS: Product[] = [
  {
    id: 1,
    name: "Fresh Atlantic Salmon",
    price: 2099, // ₹2099
    image: "https://images.unsplash.com/photo-1616459943793-f4fca51b6647?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYWxtb24lMjBmaXNofGVufDF8fHx8MTc2OTM2ODM3OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Fresh Fish",
    rating: 5,
    unit: "lb",
    inStock: true,
    availableStock: 12,
    discount: 15,
  },
  {
    id: 2,
    name: "Fresh Tuna Steak",
    price: 2799, // ₹2799
    image: "https://images.unsplash.com/photo-1562053923-52d3ebb09d31?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0dW5hJTIwZmlzaHxlbnwxfHx8fDE3NjkzNjMyNTR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Fresh Fish",
    rating: 5,
    unit: "lb",
    inStock: true,
    availableStock: 8,
  },
  {
    id: 3,
    name: "Fresh Mackerel",
    price: 1299, // ₹1299
    image: "https://images.unsplash.com/photo-1690375097427-78224325d7da?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWNrZXJlbCUyMGZpc2h8ZW58MXx8fHwxNzY5NDAxNDg4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Fresh Fish",
    rating: 4,
    unit: "lb",
    inStock: true,
    availableStock: 15,
    discount: 10,
  },
  {
    id: 4,
    name: "Dried Bombay Duck",
    price: 1599, // ₹1599
    image: "https://images.unsplash.com/photo-1572420963886-7850f1af053e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkcmllZCUyMGZpc2h8ZW58MXx8fHwxNzY5NDI2NjAwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Dry Fish",
    rating: 5,
    unit: "lb",
    inStock: true,
    availableStock: 10,
  },
  {
    id: 5,
    name: "Fresh Sea Bass",
    price: 2399, // ₹2399
    image: "https://images.unsplash.com/photo-1609815619464-de58c9ae49a8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZWFmb29kJTIwZGlzcGxheXxlbnwxfHx8fDE3Njk0MjY2MDF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Fresh Fish",
    rating: 5,
    unit: "lb",
    inStock: true,
    availableStock: 7,
  },
  {
    id: 6,
    name: "Dried Anchovies",
    price: 1099, // ₹1099
    image: "https://images.unsplash.com/photo-1572420963886-7850f1af053e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkcmllZCUyMGZpc2h8ZW58MXx8fHwxNzY5NDI2NjAwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Dry Fish",
    rating: 4,
    unit: "lb",
    inStock: true,
    availableStock: 20,
  },
  {
    id: 7,
    name: "Fresh Cod Fillet",
    price: 1899, // ₹1899
    image: "https://images.unsplash.com/photo-1674066620888-4878aad91094?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMGZpc2glMjBtYXJrZXR8ZW58MXx8fHwxNzY5NDI2NjAwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Fresh Fish",
    rating: 5,
    unit: "lb",
    inStock: true,
    availableStock: 9,
    discount: 20,
  },
  {
    id: 8,
    name: "Dried Mackerel",
    price: 1399, // ₹1399
    image: "https://images.unsplash.com/photo-1572420963886-7850f1af053e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkcmllZCUyMGZpc2h8ZW58MXx8fHwxNzY5NDI2NjAwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Dry Fish",
    rating: 4,
    unit: "lb",
    inStock: true,
    availableStock: 13,
  },
  {
    id: 9,
    name: "Fresh Red Snapper",
    price: 2199, // ₹2199
    image: "https://images.unsplash.com/photo-1609815619464-de58c9ae49a8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZWFmb29kJTIwZGlzcGxheXxlbnwxfHx8fDE3Njk0MjY2MDF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Fresh Fish",
    rating: 5,
    unit: "lb",
    inStock: false,
    availableStock: 0,
  },
  {
    id: 10,
    name: "Dried Shrimp",
    price: 1699, // ₹1699
    image: "https://images.unsplash.com/photo-1572420963886-7850f1af053e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkcmllZCUyMGZpc2h8ZW58MXx8fHwxNzY5NDI2NjAwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Dry Fish",
    rating: 5,
    unit: "lb",
    inStock: true,
    availableStock: 18,
  },
  {
    id: 11,
    name: "Fresh Halibut",
    price: 2899, // ₹2899
    image: "https://images.unsplash.com/photo-1674066620888-4878aad91094?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMGZpc2glMjBtYXJrZXR8ZW58MXx8fHwxNzY5NDI2NjAwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Fresh Fish",
    rating: 5,
    unit: "lb",
    inStock: true,
    availableStock: 6,
  },
  {
    id: 12,
    name: "Dried Squid",
    price: 1799, // ₹1799
    image: "https://images.unsplash.com/photo-1572420963886-7850f1af053e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkcmllZCUyMGZpc2h8ZW58MXx8fHwxNzY5NDI2NjAwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Dry Fish",
    rating: 4,
    unit: "lb",
    inStock: true,
    availableStock: 11,
    discount: 5,
  },
];

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const handleAddToCart = (product: Product) => {
    setCartItems((prevItems) => {
      const existingItem = prevItems.find((item) => item.id === product.id);

      if (existingItem) {
        toast.success(`Updated ${product.name} quantity in cart`);
        return prevItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        toast.success(`Added ${product.name} to cart`);
        return [...prevItems, { ...product, quantity: 1 }];
      }
    });
  };

  const handleUpdateQuantity = (productId: number, newQuantity: number) => {
    if (newQuantity < 1) return;

    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.id === productId ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const handleRemoveItem = (productId: number) => {
    setCartItems((prevItems) => prevItems.filter((item) => item.id !== productId));
    toast.success("Item removed from cart");
  };

  const cartItemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  // Modal state for product details
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const handleProductClick = (product: Product) => setSelectedProduct(product);
  const handleCloseModal = () => setSelectedProduct(null);

  return (
    <div className="min-h-screen bg-white">
      <Header cartItemCount={cartItemCount} onCartClick={() => setIsCartOpen(true)} />
      <main>
        <Hero />
        <CategorySection />
        <ProductGrid
          products={PRODUCTS}
          onAddToCart={handleAddToCart}
          onProductClick={handleProductClick}
        />
        <Features />
      </main>
      <Footer />

      <Cart
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
      />

      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          onAddToCart={handleAddToCart}
          onClose={handleCloseModal}
        />
      )}

      <Toaster position="bottom-right" />
    </div>
  );
}
