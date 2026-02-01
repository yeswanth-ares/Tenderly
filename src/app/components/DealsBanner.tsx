import { useState, useEffect } from 'react';
import { Button } from '@/app/components/ui/button';
import { Badge } from '@/app/components/ui/badge';
import { ChevronLeft, ChevronRight, Clock, Tag, TrendingUp } from 'lucide-react';

interface Deal {
  id: number;
  title: string;
  description: string;
  discount: string;
  bgGradient: string;
  icon: 'tag' | 'clock' | 'trending';
  ctaText: string;
  expiryText?: string;
}

const deals: Deal[] = [
  {
    id: 1,
    title: '🎉 Weekend Special!',
    description: 'Get up to 20% OFF on Fresh Salmon & Cod',
    discount: '20% OFF',
    bgGradient: 'from-blue-600 to-cyan-500',
    icon: 'tag',
    ctaText: 'Shop Now',
    expiryText: 'Ends Sunday'
  },
  {
    id: 2,
    title: '⚡ Flash Sale!',
    description: 'Limited Time: 15% OFF on All Dry Fish',
    discount: '15% OFF',
    bgGradient: 'from-orange-500 to-red-500',
    icon: 'clock',
    ctaText: 'Grab Deal',
    expiryText: 'Only 6 hours left'
  },
  {
    id: 3,
    title: '🔥 Hot Deal!',
    description: 'Fresh Tuna Steak - Premium Quality',
    discount: 'Best Price',
    bgGradient: 'from-purple-600 to-pink-500',
    icon: 'trending',
    ctaText: 'View Deal',
    expiryText: 'While stocks last'
  },
  {
    id: 4,
    title: '💰 Bundle Offer!',
    description: 'Buy 2 Get 10% OFF - Mix & Match Any Fish',
    discount: 'Save More',
    bgGradient: 'from-green-600 to-teal-500',
    icon: 'tag',
    ctaText: 'Start Saving',
    expiryText: 'Limited offer'
  }
];

export function DealsBanner() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Auto-rotate banners every 5 seconds
  useEffect(() => {
    if (isPaused) return;
    
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % deals.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isPaused]);

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + deals.length) % deals.length);
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % deals.length);
  };

  const currentDeal = deals[currentIndex];

  const getIcon = (icon: string) => {
    switch (icon) {
      case 'tag':
        return <Tag className="w-12 h-12 text-white/90" />;
      case 'clock':
        return <Clock className="w-12 h-12 text-white/90" />;
      case 'trending':
        return <TrendingUp className="w-12 h-12 text-white/90" />;
      default:
        return <Tag className="w-12 h-12 text-white/90" />;
    }
  };

  return (
    <section 
      className="relative overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className={`bg-gradient-to-r ${currentDeal.bgGradient} transition-all duration-500`}>
        <div className="container mx-auto px-4 py-8 md:py-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            {/* Left: Icon */}
            <div className="flex-shrink-0 hidden md:block">
              <div className="relative">
                <div className="absolute inset-0 bg-white/20 rounded-full blur-xl animate-pulse"></div>
                <div className="relative">
                  {getIcon(currentDeal.icon)}
                </div>
              </div>
            </div>

            {/* Center: Content */}
            <div className="flex-1 text-center md:text-left">
              <div className="flex items-center gap-3 mb-2 justify-center md:justify-start">
                <h2 className="text-3xl md:text-4xl font-bold text-white">
                  {currentDeal.title}
                </h2>
                {currentDeal.expiryText && (
                  <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
                    {currentDeal.expiryText}
                  </Badge>
                )}
              </div>
              <p className="text-white/90 text-lg md:text-xl mb-4">
                {currentDeal.description}
              </p>
              <div className="flex items-center gap-4 justify-center md:justify-start">
                <Button 
                  size="lg"
                  className="bg-white text-gray-900 hover:bg-gray-100 font-semibold shadow-lg"
                >
                  {currentDeal.ctaText}
                </Button>
                <span className="text-2xl md:text-3xl font-bold text-white">
                  {currentDeal.discount}
                </span>
              </div>
            </div>

            {/* Right: Navigation */}
            <div className="flex items-center gap-3">
              <Button
                variant="ghost"
                size="icon"
                className="text-white hover:bg-white/20 rounded-full"
                onClick={goToPrevious}
              >
                <ChevronLeft className="w-6 h-6" />
              </Button>
              <div className="flex gap-2">
                {deals.map((_, index) => (
                  <button
                    key={index}
                    className={`h-2 rounded-full transition-all ${
                      index === currentIndex
                        ? 'w-8 bg-white'
                        : 'w-2 bg-white/50 hover:bg-white/70'
                    }`}
                    onClick={() => setCurrentIndex(index)}
                    aria-label={`Go to deal ${index + 1}`}
                  />
                ))}
              </div>
              <Button
                variant="ghost"
                size="icon"
                className="text-white hover:bg-white/20 rounded-full"
                onClick={goToNext}
              >
                <ChevronRight className="w-6 h-6" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/20">
        <div
          className="h-full bg-white transition-all duration-100"
          style={{
            width: isPaused ? '0%' : '100%',
            animation: isPaused ? 'none' : 'progress 5s linear'
          }}
        />
      </div>

      <style>{`
        @keyframes progress {
          from {
            width: 0%;
          }
          to {
            width: 100%;
          }
        }
      `}</style>
    </section>
  );
}
