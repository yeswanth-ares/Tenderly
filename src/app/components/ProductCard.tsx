import { Card, CardContent, CardFooter } from "@/app/components/ui/card";
import { Button } from "@/app/components/ui/button";
import { Badge } from "@/app/components/ui/badge";
import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";
import { ShoppingCart, Star } from "lucide-react";

export interface Recipe {
  name: string;
  cookingTime: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  ingredients: string[];
  instructions: string[];
}

export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  category: string;
  rating: number;
  unit: string;
  inStock: boolean;
  availableStock: number;
  discount?: number;
  recipes?: Recipe[];
}

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  onProductClick?: (product: Product) => void;
}

export function ProductCard({ product, onAddToCart, onProductClick }: ProductCardProps) {
  const discountedPrice = product.discount
    ? product.price - (product.price * product.discount) / 100
    : product.price;

  return (
    <Card className="overflow-hidden group hover:shadow-lg transition-shadow cursor-pointer" onClick={() => onProductClick && onProductClick(product)}>
      <div className="relative h-48 overflow-hidden bg-gray-100">
        <ImageWithFallback
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        />
        {product.discount && (
          <Badge className="absolute top-2 right-2 bg-red-600">
            {product.discount}% OFF
          </Badge>
        )}
        {!product.inStock && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
            <Badge variant="secondary">Out of Stock</Badge>
          </div>
        )}
      </div>

      <CardContent className="p-4">
        <Badge variant="outline" className="mb-2 text-xs">
          {product.category}
        </Badge>
        <h4 className="font-semibold mb-2 line-clamp-2">{product.name}</h4>
        
        <div className="flex items-center gap-1 mb-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className={`h-3 w-3 ${
                i < product.rating
                  ? "fill-yellow-400 text-yellow-400"
                  : "text-gray-300"
              }`}
            />
          ))}
          <span className="text-xs text-gray-600 ml-1">({product.rating}.0)</span>
        </div>

        <div className="flex items-baseline gap-2">
          <span className="text-lg font-bold text-blue-600">
            ₹{discountedPrice.toLocaleString("en-IN")}
          </span>
          {product.discount && (
            <span className="text-sm text-gray-400 line-through">
              ₹{product.price.toLocaleString("en-IN")}
            </span>
          )}
          <span className="text-xs text-gray-500">/ {product.unit}</span>
        </div>
        <div className="text-xs text-green-700 mt-1">
          Stock: {product.availableStock} kg
        </div>
      </CardContent>

      <CardFooter className="p-4 pt-0">
        <Button
          className="w-full"
          onClick={() => onAddToCart(product)}
          disabled={!product.inStock}
        >
          <ShoppingCart className="h-4 w-4 mr-2" />
          Add to Cart
        </Button>
      </CardFooter>
    </Card>
  );
}
