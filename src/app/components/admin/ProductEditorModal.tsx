import { useEffect, useState } from 'react';
import { useProducts } from '@/app/contexts/ProductsContext';
import { Product } from '@/app/components/ProductCard';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/app/components/ui/dialog';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';
import { Label } from '@/app/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/app/components/ui/select';
import { Switch } from '@/app/components/ui/switch';
import { toast } from 'sonner';

interface ProductEditorModalProps {
  isOpen: boolean;
  onClose: () => void;
  product: Product | null; // null for add, Product for edit
}

export function ProductEditorModal({ isOpen, onClose, product }: ProductEditorModalProps) {
  const { addProduct, updateProduct } = useProducts();
  const isEditing = product !== null;

  const [formData, setFormData] = useState({
    name: '',
    price: '',
    image: '',
    category: 'Fresh Fish',
    rating: '5',
    unit: 'lb',
    inStock: true,
    availableStock: '',
    discount: '',
  });

  // Load product data when editing
  useEffect(() => {
    if (product) {
      setFormData({
        name: product.name,
        price: (product.price / 100).toFixed(2), // Convert from paise to rupees
        image: product.image,
        category: product.category,
        rating: product.rating.toString(),
        unit: product.unit,
        inStock: product.inStock,
        availableStock: product.availableStock.toString(),
        discount: product.discount?.toString() || '',
      });
    } else {
      // Reset form for new product
      setFormData({
        name: '',
        price: '',
        image: '',
        category: 'Fresh Fish',
        rating: '5',
        unit: 'lb',
        inStock: true,
        availableStock: '',
        discount: '',
      });
    }
  }, [product, isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Validation
    const price = parseFloat(formData.price);
    const availableStock = parseInt(formData.availableStock);
    const rating = parseFloat(formData.rating);
    const discount = formData.discount ? parseInt(formData.discount) : undefined;

    if (!formData.name.trim()) {
      toast.error('Product name is required');
      return;
    }

    if (isNaN(price) || price <= 0) {
      toast.error('Please enter a valid price');
      return;
    }

    if (isNaN(availableStock) || availableStock < 0) {
      toast.error('Please enter a valid stock quantity');
      return;
    }

    if (isNaN(rating) || rating < 1 || rating > 5) {
      toast.error('Rating must be between 1 and 5');
      return;
    }

    if (discount !== undefined && (isNaN(discount) || discount < 0 || discount > 100)) {
      toast.error('Discount must be between 0 and 100');
      return;
    }

    if (!formData.image.trim() || !formData.image.startsWith('http')) {
      toast.error('Please enter a valid image URL');
      return;
    }

    const productData = {
      name: formData.name.trim(),
      price: Math.round(price * 100), // Convert to paise
      image: formData.image.trim(),
      category: formData.category,
      rating,
      unit: formData.unit,
      inStock: formData.inStock,
      availableStock,
      discount,
    };

    if (isEditing && product) {
      updateProduct(product.id, productData);
      toast.success('Product updated successfully');
    } else {
      addProduct(productData);
      toast.success('Product added successfully');
    }

    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{isEditing ? 'Edit Product' : 'Add New Product'}</DialogTitle>
          <DialogDescription>
            {isEditing
              ? 'Update product information below'
              : 'Fill in the details to add a new product to your inventory'}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2 space-y-2">
              <Label htmlFor="name">Product Name *</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g., Fresh Atlantic Salmon"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="price">Price (₹) *</Label>
              <Input
                id="price"
                type="number"
                step="0.01"
                min="0"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                placeholder="e.g., 20.99"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="discount">Discount (%)</Label>
              <Input
                id="discount"
                type="number"
                min="0"
                max="100"
                value={formData.discount}
                onChange={(e) => setFormData({ ...formData, discount: e.target.value })}
                placeholder="e.g., 15"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="category">Category *</Label>
              <Select
                value={formData.category}
                onValueChange={(value) => setFormData({ ...formData, category: value })}
              >
                <SelectTrigger id="category">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Fresh Fish">Fresh Fish</SelectItem>
                  <SelectItem value="Dry Fish">Dry Fish</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="rating">Rating (1-5) *</Label>
              <Input
                id="rating"
                type="number"
                step="0.1"
                min="1"
                max="5"
                value={formData.rating}
                onChange={(e) => setFormData({ ...formData, rating: e.target.value })}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="stock">Available Stock *</Label>
              <Input
                id="stock"
                type="number"
                min="0"
                value={formData.availableStock}
                onChange={(e) => setFormData({ ...formData, availableStock: e.target.value })}
                placeholder="e.g., 12"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="unit">Unit *</Label>
              <Select
                value={formData.unit}
                onValueChange={(value) => setFormData({ ...formData, unit: value })}
              >
                <SelectTrigger id="unit">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="lb">lb (pound)</SelectItem>
                  <SelectItem value="kg">kg (kilogram)</SelectItem>
                  <SelectItem value="pc">pc (piece)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="col-span-2 space-y-2">
              <Label htmlFor="image">Image URL *</Label>
              <Input
                id="image"
                type="url"
                value={formData.image}
                onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                placeholder="https://example.com/image.jpg"
                required
              />
            </div>

            <div className="col-span-2 flex items-center space-x-2">
              <Switch
                id="inStock"
                checked={formData.inStock}
                onCheckedChange={(checked) => setFormData({ ...formData, inStock: checked })}
              />
              <Label htmlFor="inStock" className="cursor-pointer">
                Product is in stock
              </Label>
            </div>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit">
              {isEditing ? 'Update Product' : 'Add Product'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
