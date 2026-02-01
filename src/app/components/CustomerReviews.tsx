import { Star } from 'lucide-react';
import { Card, CardContent } from '@/app/components/ui/card';
import { Avatar, AvatarFallback } from '@/app/components/ui/avatar';

const reviews = [
  {
    id: 1,
    name: 'Sarah Johnson',
    rating: 5,
    comment: 'The freshest fish I\'ve ever purchased online! The Atlantic Salmon was exceptional. Delivered on time and perfectly packaged.',
    date: 'January 20, 2026',
    initials: 'SJ',
  },
  {
    id: 2,
    name: 'Michael Chen',
    rating: 5,
    comment: 'Amazing quality and great customer service. The dry fish selection is outstanding. Will definitely order again!',
    date: 'January 18, 2026',
    initials: 'MC',
  },
  {
    id: 3,
    name: 'Priya Sharma',
    rating: 5,
    comment: 'Best online fish market! Fresh products, reasonable prices, and fast delivery. The tuna steak was restaurant quality.',
    date: 'January 15, 2026',
    initials: 'PS',
  },
  {
    id: 4,
    name: 'David Williams',
    rating: 4,
    comment: 'Very satisfied with my purchase. The fish was fresh and the packaging was excellent. Highly recommend!',
    date: 'January 12, 2026',
    initials: 'DW',
  },
  {
    id: 5,
    name: 'Aisha Patel',
    rating: 5,
    comment: 'Love the variety of both fresh and dry fish. The quality is consistently excellent. My go-to place for seafood!',
    date: 'January 10, 2026',
    initials: 'AP',
  },
  {
    id: 6,
    name: 'James Miller',
    rating: 5,
    comment: 'Outstanding service! The cod fillet was perfectly fresh. Great prices and the discount deals are fantastic.',
    date: 'January 8, 2026',
    initials: 'JM',
  },
];

export function CustomerReviews() {
  const averageRating = (
    reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length
  ).toFixed(1);

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            What Our Customers Say
          </h2>
          <div className="flex items-center justify-center gap-2 mb-2">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-6 h-6 ${
                    i < Math.floor(Number(averageRating))
                      ? 'fill-yellow-400 text-yellow-400'
                      : 'text-gray-300'
                  }`}
                />
              ))}
            </div>
            <span className="text-2xl font-bold text-gray-900">{averageRating}</span>
          </div>
          <p className="text-gray-600">Based on {reviews.length} reviews</p>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review) => (
            <Card key={review.id} className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                {/* Rating */}
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < review.rating
                          ? 'fill-yellow-400 text-yellow-400'
                          : 'text-gray-300'
                      }`}
                    />
                  ))}
                </div>

                {/* Comment */}
                <p className="text-gray-700 mb-4 line-clamp-4">
                  "{review.comment}"
                </p>

                {/* User Info */}
                <div className="flex items-center gap-3 pt-4 border-t">
                  <Avatar>
                    <AvatarFallback className="bg-blue-600 text-white font-semibold">
                      {review.initials}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold text-gray-900">{review.name}</p>
                    <p className="text-sm text-gray-500">{review.date}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-12">
          <p className="text-gray-600 text-lg">
            Join thousands of satisfied customers enjoying premium seafood
          </p>
        </div>
      </div>
    </section>
  );
}
