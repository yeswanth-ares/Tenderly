import { useState } from "react";
import { Header } from "@/app/components/Header";
import { Hero } from "@/app/components/Hero";
import { DealsBanner } from "@/app/components/DealsBanner";
import { CategorySection } from "@/app/components/CategorySection";
import { ProductGrid } from "@/app/components/ProductGrid";
import { CustomerReviews } from "@/app/components/CustomerReviews";
import { Features } from "@/app/components/Features";
import { Footer } from "@/app/components/Footer";
import { Cart, CartItem } from "@/app/components/Cart";
import { Product } from "@/app/components/ProductCard";
import { ProductModal } from "@/app/components/ProductModal";
import { Toaster } from "@/app/components/ui/sonner";
import { toast } from "sonner";
import { useProducts } from "@/app/contexts/ProductsContext";

export default function CustomerStore() {
  const { products } = useProducts();
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Filter products based on search query
  const filteredProducts = products.filter(product => {
    if (!searchQuery.trim()) return true;
    const query = searchQuery.toLowerCase();
    return (
      product.name.toLowerCase().includes(query) ||
      product.category.toLowerCase().includes(query)
    );
  });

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

  const handleClearCart = () => {
    setCartItems([]);
  };

  const cartItemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  // Modal state for product details
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const handleProductClick = (product: Product) => setSelectedProduct(product);
  const handleCloseModal = () => setSelectedProduct(null);

  return (
    <div className="min-h-screen bg-white">
      <Header 
        cartItemCount={cartItemCount} 
        onCartClick={() => setIsCartOpen(true)}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />
      <main>
        <Hero />
        <DealsBanner />
        <CategorySection />
        {searchQuery && (
          <div className="container mx-auto px-4 py-4">
            <p className="text-gray-600">
              {filteredProducts.length > 0
                ? `Showing ${filteredProducts.length} result${filteredProducts.length !== 1 ? 's' : ''} for "${searchQuery}"`
                : `No results found for "${searchQuery}"`}
            </p>
          </div>
        )}
        <ProductGrid
          products={filteredProducts}
          onAddToCart={handleAddToCart}
          onProductClick={handleProductClick}
        />
        <CustomerReviews />
        <Features />
      </main>
      <Footer />

      <Cart
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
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
