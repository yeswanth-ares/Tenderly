import { Card } from "@/app/components/ui/card";
import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";
import { Fish, Wind } from "lucide-react";

export function CategorySection() {
  return (
    <section className="py-12 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10">
          <h3 className="text-3xl font-bold mb-2">Shop by Category</h3>
          <p className="text-gray-600">Choose from our wide selection of fresh and dry fish</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          <Card className="overflow-hidden group cursor-pointer hover:shadow-xl transition-shadow">
            <div className="relative h-64">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1609815619464-de58c9ae49a8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZWFmb29kJTIwZGlzcGxheXxlbnwxfHx8fDE3Njk0MjY2MDF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Fresh Fish"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <div className="flex items-center gap-2 mb-2">
                  <Fish className="h-6 w-6" />
                  <h4 className="text-2xl font-bold">Fresh Fish</h4>
                </div>
                <p className="text-sm text-gray-200">Daily catch, maximum freshness</p>
              </div>
            </div>
          </Card>

          <Card className="overflow-hidden group cursor-pointer hover:shadow-xl transition-shadow">
            <div className="relative h-64">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1572420963886-7850f1af053e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkcmllZCUyMGZpc2h8ZW58MXx8fHwxNzY5NDI2NjAwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Dry Fish"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <div className="flex items-center gap-2 mb-2">
                  <Wind className="h-6 w-6" />
                  <h4 className="text-2xl font-bold">Dry Fish</h4>
                </div>
                <p className="text-sm text-gray-200">Traditionally preserved, authentic taste</p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
