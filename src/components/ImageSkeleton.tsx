"use client";

interface ImageSkeletonProps {
  className?: string;
  variant?: 'default' | 'gallery' | 'hero';
}

export function ImageSkeleton({ className = "", variant = 'default' }: ImageSkeletonProps) {
  const baseClasses = "absolute inset-0 animate-pulse";
  
  const variantClasses = {
    default: "bg-gradient-to-br from-gray-700 via-gray-600 to-gray-700",
    gallery: "bg-gradient-to-br from-gray-600 via-gray-500 to-gray-600",
    hero: "bg-gradient-to-br from-gray-800 via-gray-700 to-gray-800"
  };

  return (
    <div className={`${baseClasses} ${variantClasses[variant]} ${className}`}>
      {/* Shimmer effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-shimmer" />
    </div>
  );
}
