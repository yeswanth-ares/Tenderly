import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Fish } from 'lucide-react';

export default function LandingPage() {
  const navigate = useNavigate();
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    // Start zoom out animation after a brief pause
    const timer = setTimeout(() => {
      setIsAnimating(true);
      // Navigate to home page when animation completes
      setTimeout(() => {
        navigate('/home');
      }, 1500); // Match this with animation duration
    }, 800);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-blue-600 via-blue-500 to-cyan-500 flex items-center justify-center overflow-hidden">
      <div
        className={`transition-all duration-[1500ms] ease-in-out ${
          isAnimating
            ? 'scale-[20] opacity-0'
            : 'scale-100 opacity-100'
        }`}
      >
        <div className="flex flex-col items-center space-y-6">
          {/* Logo */}
          <div className="relative">
            <div className="absolute inset-0 bg-white/30 rounded-full blur-3xl animate-pulse"></div>
            <div className="relative bg-white p-8 rounded-full shadow-2xl">
              <Fish className="w-24 h-24 text-blue-600" />
            </div>
          </div>
          
          {/* Brand Name */}
          <div className="text-center space-y-2">
            <h1 className="text-5xl font-bold text-white tracking-wide">
              Ocean Fresh
            </h1>
            <p className="text-xl text-white/90 font-light tracking-wider">
              Premium Fish Market
            </p>
          </div>

          {/* Subtle loading indicator */}
          <div className="flex space-x-2 mt-8">
            <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
            <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
            <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
          </div>
        </div>
      </div>
    </div>
  );
}
