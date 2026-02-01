import { Truck, Shield, Clock, Phone } from "lucide-react";
import { Card, CardContent } from "@/app/components/ui/card";

export function Features() {
  const features = [
    {
      icon: Truck,
      title: "Free Delivery",
      description: "Free delivery on orders over ₹4000",
    },
    {
      icon: Shield,
      title: "Quality Guaranteed",
      description: "100% fresh and quality assured",
    },
    {
      icon: Clock,
      title: "24/7 Service",
      description: "Order anytime, we're always available",
    },
    {
      icon: Phone,
      title: "Customer Support",
      description: "Dedicated support team ready to help",
    },
  ];

  return (
    <section className="py-12 bg-blue-50">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card key={index} className="border-none shadow-sm">
                <CardContent className="p-6 text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-100 mb-4">
                    <Icon className="h-8 w-8 text-blue-600" />
                  </div>
                  <h4 className="font-semibold mb-2">{feature.title}</h4>
                  <p className="text-sm text-gray-600">{feature.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
