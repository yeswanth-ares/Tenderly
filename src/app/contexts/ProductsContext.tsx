import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, Recipe } from '@/app/components/ProductCard';

interface ProductsContextType {
  products: Product[];
  addProduct: (product: Omit<Product, 'id'>) => void;
  updateProduct: (id: number, product: Partial<Product>) => void;
  deleteProduct: (id: number) => void;
}

const ProductsContext = createContext<ProductsContextType | undefined>(undefined);

// Initial product data
const INITIAL_PRODUCTS: Product[] = [
  {
    id: 1,
    name: "Fresh Atlantic Salmon",
    price: 2099,
    image: "https://images.unsplash.com/photo-1616459943793-f4fca51b6647?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYWxtb24lMjBmaXNofGVufDF8fHx8MTc2OTM2ODM3OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Fresh Fish",
    rating: 5,
    unit: "lb",
    inStock: true,
    availableStock: 12,
    discount: 15,
    recipes: [
      {
        name: "Grilled Salmon with Lemon Butter",
        cookingTime: "20 mins",
        difficulty: "Easy",
        ingredients: [
          "Fresh Atlantic Salmon fillet",
          "2 tbsp butter",
          "1 lemon (juice and zest)",
          "2 cloves garlic, minced",
          "Salt and pepper to taste",
          "Fresh dill for garnish"
        ],
        instructions: [
          "Preheat grill to medium-high heat",
          "Season salmon with salt and pepper",
          "Melt butter with garlic and lemon juice",
          "Grill salmon skin-side down for 6-8 minutes",
          "Flip and cook for 4-5 minutes until flaky",
          "Drizzle with lemon butter and garnish with dill"
        ]
      },
      {
        name: "Honey Glazed Salmon",
        cookingTime: "25 mins",
        difficulty: "Easy",
        ingredients: [
          "Fresh Atlantic Salmon fillet",
          "3 tbsp honey",
          "2 tbsp soy sauce",
          "1 tbsp olive oil",
          "1 tsp ginger, grated",
          "Sesame seeds for garnish"
        ],
        instructions: [
          "Preheat oven to 400°F (200°C)",
          "Mix honey, soy sauce, oil, and ginger",
          "Place salmon on baking sheet",
          "Brush with half the glaze",
          "Bake for 12-15 minutes",
          "Brush with remaining glaze and sprinkle sesame seeds"
        ]
      }
    ]
  },
  {
    id: 2,
    name: "Fresh Tuna Steak",
    price: 2799,
    image: "https://images.unsplash.com/photo-1562053923-52d3ebb09d31?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0dW5hJTIwZmlzaHxlbnwxfHx8fDE3NjkzNjMyNTR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Fresh Fish",
    rating: 5,
    unit: "lb",
    inStock: true,
    availableStock: 8,
    recipes: [
      {
        name: "Seared Tuna Steak",
        cookingTime: "10 mins",
        difficulty: "Medium",
        ingredients: [
          "Fresh Tuna Steak",
          "2 tbsp sesame oil",
          "Soy sauce",
          "Wasabi",
          "Sesame seeds",
          "Black pepper"
        ],
        instructions: [
          "Pat tuna dry and season with salt and pepper",
          "Heat sesame oil in a pan over high heat",
          "Sear tuna for 1-2 minutes each side (for rare)",
          "Remove and slice thinly",
          "Serve with soy sauce and wasabi",
          "Garnish with sesame seeds"
        ]
      }
    ]
  },
  {
    id: 3,
    name: "Fresh Mackerel",
    price: 1299,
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
    price: 1599,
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
    price: 2399,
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
    price: 1099,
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
    price: 1899,
    image: "https://images.unsplash.com/photo-1674066620888-4878aad91094?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMGZpc2glMjBtYXJrZXR8ZW58MXx8fHwxNzY5NDI2NjAwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Fresh Fish",
    rating: 5,
    unit: "lb",
    inStock: true,
    availableStock: 9,
    discount: 20,
    recipes: [
      {
        name: "Baked Cod with Herbs",
        cookingTime: "30 mins",
        difficulty: "Easy",
        ingredients: [
          "Fresh Cod Fillet",
          "2 tbsp olive oil",
          "Fresh parsley and thyme",
          "1 lemon, sliced",
          "Cherry tomatoes",
          "Salt and pepper"
        ],
        instructions: [
          "Preheat oven to 375°F (190°C)",
          "Place cod in a baking dish",
          "Drizzle with olive oil and season",
          "Top with herbs, lemon slices, and tomatoes",
          "Bake for 20-25 minutes until flaky",
          "Serve immediately"
        ]
      }
    ]
  },
  {
    id: 8,
    name: "Dried Mackerel",
    price: 1399,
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
    price: 2199,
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
    price: 1699,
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
    price: 2899,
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
    price: 1799,
    image: "https://images.unsplash.com/photo-1572420963886-7850f1af053e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkcmllZCUyMGZpc2h8ZW58MXx8fHwxNzY5NDI2NjAwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Dry Fish",
    rating: 4,
    unit: "lb",
    inStock: true,
    availableStock: 11,
    discount: 5,
  },
];

const STORAGE_KEY = 'fishmarket_products';

export const ProductsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>(() => {
    // Load from localStorage if available
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch (e) {
        console.error('Failed to parse stored products:', e);
        return INITIAL_PRODUCTS;
      }
    }
    return INITIAL_PRODUCTS;
  });

  // Sync to localStorage whenever products change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
  }, [products]);

  const addProduct = (newProduct: Omit<Product, 'id'>) => {
    const maxId = products.length > 0 ? Math.max(...products.map(p => p.id)) : 0;
    const product: Product = {
      ...newProduct,
      id: maxId + 1,
    };
    setProducts(prev => [...prev, product]);
  };

  const updateProduct = (id: number, updates: Partial<Product>) => {
    setProducts(prev =>
      prev.map(product =>
        product.id === id ? { ...product, ...updates } : product
      )
    );
  };

  const deleteProduct = (id: number) => {
    setProducts(prev => prev.filter(product => product.id !== id));
  };

  return (
    <ProductsContext.Provider value={{ products, addProduct, updateProduct, deleteProduct }}>
      {children}
    </ProductsContext.Provider>
  );
};

export const useProducts = () => {
  const context = useContext(ProductsContext);
  if (context === undefined) {
    throw new Error('useProducts must be used within a ProductsProvider');
  }
  return context;
};
