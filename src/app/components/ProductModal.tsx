import React, { useState } from "react";
import { Product } from "./ProductCard";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Clock, ChefHat, Star } from "lucide-react";

interface ProductModalProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  onClose: () => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({ product, onAddToCart, onClose }) => {
  const [selectedRecipeIndex, setSelectedRecipeIndex] = useState(0);

  const discountedPrice = product.discount
    ? product.price - (product.price * product.discount) / 100
    : product.price;

  const formatPrice = (price: number) => `₹${(price / 100).toFixed(2)}`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-70 p-4"
      onClick={onClose}
      style={{ cursor: "pointer" }}
    >
      <div
        className="bg-white rounded-lg shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto relative"
        onClick={e => e.stopPropagation()}
        style={{ cursor: "default" }}
      >
        {/* Close Button */}
        <button 
          className="absolute top-4 right-4 z-10 text-gray-500 hover:text-gray-700 bg-white rounded-full p-2 shadow-lg text-2xl font-bold w-10 h-10 flex items-center justify-center"
          onClick={onClose}
        >
          ×
        </button>

        {/* Product Image */}
        <div className="relative h-80 overflow-hidden rounded-t-lg bg-gray-100">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
          />
          {product.discount && (
            <Badge className="absolute top-4 left-4 bg-red-600 text-lg px-3 py-1">
              {product.discount}% OFF
            </Badge>
          )}
        </div>

        {/* Product Info */}
        <div className="p-6">
          <div className="mb-4">
            <h2 className="text-3xl font-bold mb-2">{product.name}</h2>
            <div className="flex items-center gap-2 mb-3">
              <Badge variant="outline" className="text-sm">{product.category}</Badge>
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                <span className="font-semibold">{product.rating}</span>
              </div>
            </div>
            
            <div className="flex items-baseline gap-3 mb-3">
              <span className="text-3xl font-bold text-blue-600">
                {formatPrice(discountedPrice)}
              </span>
              {product.discount && (
                <span className="text-xl text-gray-400 line-through">
                  {formatPrice(product.price)}
                </span>
              )}
              <span className="text-gray-600">/ {product.unit}</span>
            </div>

            <div className="flex gap-4 text-sm text-gray-600 mb-4">
              <span>Stock: <strong>{product.availableStock} {product.unit}</strong></span>
              <span className={product.inStock ? "text-green-600" : "text-red-600"}>
                {product.inStock ? "✓ In Stock" : "✗ Out of Stock"}
              </span>
            </div>

            <Button 
              className="w-full mb-6" 
              size="lg"
              onClick={() => onAddToCart(product)} 
              disabled={!product.inStock}
            >
              Add to Cart
            </Button>
          </div>

          {/* Side by Side Layout: Details and Recipes */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-4">
            {/* Product Details Section */}
            <div>
              <Card>
                <CardHeader>
                  <CardTitle>About This Product</CardTitle>
                  <CardDescription>Product information and details</CardDescription>
                </CardHeader>
                <CardContent className="space-y-2">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="font-semibold">Category:</span> {product.category}
                    </div>
                    <div>
                      <span className="font-semibold">Unit:</span> {product.unit}
                    </div>
                    <div>
                      <span className="font-semibold">Rating:</span> {product.rating} / 5
                    </div>
                    <div>
                      <span className="font-semibold">Available:</span> {product.availableStock} {product.unit}
                    </div>
                  </div>
                  <div className="mt-4 bg-blue-50 p-4 rounded-lg">
                    <p className="text-sm text-gray-700">
                      Premium quality {product.name.toLowerCase()} sourced fresh daily. 
                      Perfect for grilling, baking, or pan-searing. Rich in omega-3 fatty acids and protein.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Recipe Suggestions Section */}
            <div>
              {product.recipes && product.recipes.length > 0 ? (
                <div className="space-y-4">
                  {/* Recipe Selector */}
                  {product.recipes.length > 1 && (
                    <div className="flex gap-2 flex-wrap">
                      {product.recipes.map((recipe, index) => (
                        <Button
                          key={index}
                          variant={selectedRecipeIndex === index ? "default" : "outline"}
                          size="sm"
                          onClick={() => setSelectedRecipeIndex(index)}
                        >
                          {recipe.name}
                        </Button>
                      ))}
                    </div>
                  )}

                  {/* Selected Recipe */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <ChefHat className="w-5 h-5" />
                        Recipe: {product.recipes[selectedRecipeIndex].name}
                      </CardTitle>
                      <div className="flex gap-4 text-sm text-gray-600">
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {product.recipes[selectedRecipeIndex].cookingTime}
                        </div>
                        <Badge variant="secondary">
                          {product.recipes[selectedRecipeIndex].difficulty}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {/* Ingredients */}
                      <div>
                        <h4 className="font-semibold mb-2 text-lg">Ingredients:</h4>
                        <ul className="space-y-1">
                          {product.recipes[selectedRecipeIndex].ingredients.map((ingredient, idx) => (
                            <li key={idx} className="flex items-start gap-2">
                              <span className="text-blue-600 mt-1">•</span>
                              <span className="text-sm">{ingredient}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Instructions */}
                      <div>
                        <h4 className="font-semibold mb-2 text-lg">Instructions:</h4>
                        <ol className="space-y-2">
                          {product.recipes[selectedRecipeIndex].instructions.map((instruction, idx) => (
                            <li key={idx} className="flex gap-3">
                              <span className="flex-shrink-0 w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-semibold">
                                {idx + 1}
                              </span>
                              <span className="pt-0.5 text-sm">{instruction}</span>
                            </li>
                          ))}
                        </ol>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              ) : (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <ChefHat className="w-5 h-5" />
                      Recipe Suggestions
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-6 text-center text-gray-500">
                    No recipes available for this product yet.
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
