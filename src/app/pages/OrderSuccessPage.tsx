import { useLocation, useNavigate } from 'react-router-dom';
import { Button } from '@/app/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Separator } from '@/app/components/ui/separator';
import { CheckCircle, Package, MapPin, Mail, Phone, ArrowRight } from 'lucide-react';

export default function OrderSuccessPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const { orderData } = location.state || {};

  if (!orderData) {
    navigate('/home');
    return null;
  }

  const formatPrice = (price: number) => `₹${(price / 100).toFixed(2)}`;
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4 max-w-3xl">
        {/* Success Icon */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-4">
            <CheckCircle className="w-12 h-12 text-green-600" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Order Placed Successfully!</h1>
          <p className="text-gray-600">
            Thank you for your purchase. Your order has been confirmed.
          </p>
        </div>

        {/* Order Details Card */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Order Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-gray-600">Order ID</p>
                <p className="font-semibold">{orderData.orderId}</p>
              </div>
              <div>
                <p className="text-gray-600">Payment ID</p>
                <p className="font-semibold">{orderData.paymentId}</p>
              </div>
              <div>
                <p className="text-gray-600">Order Date</p>
                <p className="font-semibold">{formatDate(orderData.date)}</p>
              </div>
              <div>
                <p className="text-gray-600">Status</p>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                  {orderData.status}
                </span>
              </div>
            </div>

            <Separator />

            {/* Customer Information */}
            <div>
              <h3 className="font-semibold mb-3 flex items-center gap-2">
                <Package className="w-4 h-4" />
                Customer Information
              </h3>
              <div className="space-y-2 text-sm bg-gray-50 p-4 rounded-lg">
                <p className="flex items-center gap-2">
                  <span className="text-gray-600">Name:</span>
                  <span className="font-medium">{orderData.customer.name}</span>
                </p>
                <p className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-gray-400" />
                  <span className="font-medium">{orderData.customer.email}</span>
                </p>
                <p className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-gray-400" />
                  <span className="font-medium">{orderData.customer.phone}</span>
                </p>
              </div>
            </div>

            {/* Delivery Address */}
            <div>
              <h3 className="font-semibold mb-3 flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                Delivery Address
              </h3>
              <div className="text-sm bg-gray-50 p-4 rounded-lg">
                <p>{orderData.customer.address}</p>
                <p>
                  {orderData.customer.city}, {orderData.customer.state} - {orderData.customer.pincode}
                </p>
              </div>
            </div>

            <Separator />

            {/* Order Items */}
            <div>
              <h3 className="font-semibold mb-3">Order Items</h3>
              <div className="space-y-3">
                {orderData.items.map((item: any) => {
                  const itemPrice = item.discount
                    ? item.price - (item.price * item.discount) / 100
                    : item.price;
                  return (
                    <div key={item.id} className="flex gap-4 bg-gray-50 p-3 rounded-lg">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-20 h-20 object-cover rounded"
                      />
                      <div className="flex-1">
                        <p className="font-medium">{item.name}</p>
                        <p className="text-sm text-gray-600">
                          Quantity: {item.quantity} × {formatPrice(itemPrice)}
                        </p>
                      </div>
                      <p className="font-semibold">{formatPrice(itemPrice * item.quantity)}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            <Separator />

            {/* Price Summary */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Subtotal</span>
                <span>{formatPrice(orderData.subtotal)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Delivery Fee</span>
                <span>{orderData.deliveryFee === 0 ? 'FREE' : formatPrice(orderData.deliveryFee)}</span>
              </div>
              <Separator />
              <div className="flex justify-between font-bold text-lg">
                <span>Total Paid</span>
                <span className="text-green-600">{formatPrice(orderData.total)}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Estimated Delivery */}
        <Card className="mb-6 bg-blue-50 border-blue-200">
          <CardContent className="p-6">
            <div className="flex items-start gap-3">
              <Package className="w-6 h-6 text-blue-600 mt-1" />
              <div>
                <h3 className="font-semibold text-blue-900 mb-1">Estimated Delivery</h3>
                <p className="text-sm text-blue-800">
                  Your order will be delivered within 2-3 business days. 
                  We'll send you tracking information once your order is shipped.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4">
          <Button
            onClick={() => navigate('/home')}
            className="flex-1"
            size="lg"
          >
            Continue Shopping
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
          <Button
            onClick={() => window.print()}
            variant="outline"
            className="flex-1"
            size="lg"
          >
            Print Receipt
          </Button>
        </div>

        <p className="text-center text-sm text-gray-600 mt-6">
          A confirmation email has been sent to {orderData.customer.email}
        </p>
      </div>
    </div>
  );
}
