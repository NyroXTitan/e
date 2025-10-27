import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { ArrowLeft, ArrowRight, Star, ShoppingCart, Heart } from "lucide-react";

const ProductCarousel = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [startIndex, setStartIndex] = useState(0);
  const visibleCount = 4; // show 4 at a time

  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await axios.get("http://localhost:5000/api/products");

      // 📌 Sort products by avg_rating (desc) then total_reviews (desc)
      const sorted = [...res.data].sort((a, b) => {
        if (b.avg_rating === a.avg_rating) {
          return b.total_reviews - a.total_reviews;
        }
        return b.avg_rating - a.avg_rating;
      });

      // 📌 Take top 10
      const bestTen = sorted.slice(0, 10);

      setProducts(bestTen);
    } catch (err) {
      console.error("❌ Failed to fetch products", err);
      setError("Failed to load products. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);


  const handlePrev = () => {
    setStartIndex((prev) => Math.max(prev - visibleCount, 0));
  };

  const handleNext = () => {
    const maxStart = products.length - visibleCount;
    setStartIndex((prev) => Math.min(prev + visibleCount, maxStart));
  };

  const visibleProducts = products.slice(startIndex, startIndex + visibleCount);

  // Render star rating
  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < 5; i++) {
      if (i < fullStars) {
        stars.push(<Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />);
      } else if (i === fullStars && hasHalfStar) {
        stars.push(<Star key={i} className="h-4 w-4 text-yellow-400 fill-current opacity-50" />);
      } else {
        stars.push(<Star key={i} className="h-4 w-4 text-gray-300" />);
      }
    }
    return stars;
  };

  if (loading) {
    return (
      <section className="bg-gray-50 py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading products...</p>
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="bg-gray-50 py-16 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <div className="bg-red-50 border border-red-200 rounded-lg p-6">
            <p className="text-red-600 mb-4">{error}</p>
            <button 
              onClick={fetchProducts}
              className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
            >
              Try Again
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-gray-50 py-16 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header + Nav */}
        <div className="flex flex-col sm:flex-row items-center justify-between mb-8">
          <div className="text-center sm:text-left mb-4 sm:mb-0">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Featured Products</h2>
            <p className="text-gray-600">Top-rated products for your pets</p>
          </div>
          <div className="flex space-x-2">
            <button
              onClick={handlePrev}
              disabled={startIndex === 0}
              className="p-3 rounded-full border border-gray-300 hover:bg-white hover:border-purple-300 disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-200"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
            <button
              onClick={handleNext}
              disabled={startIndex + visibleCount >= products.length}
              className="p-3 rounded-full border border-gray-300 hover:bg-white hover:border-purple-300 disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-200"
            >
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Product Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {visibleProducts.map((product) => {
            const v = product.variants?.[0]; // ✅ first variant
            const hasDiscount = v?.discount > 0;
            const salePrice = hasDiscount
              ? v.price - (v.price * v.discount) / 100
              : v?.price;

            return (
              <Link
                key={product._id}
                to={`/products/${product._id}`}
                className="bg-white rounded-xl overflow-hidden group shadow-md hover:shadow-xl hover:shadow-purple-500/20 transition-all duration-300 hover:-translate-y-1"
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  {product.images?.length > 0 ? (
                    <img
                      src={`http://localhost:5000/uploads/${product.images[0]}`}
                      alt={product.name}
                      className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gray-100 text-gray-400">
                      <div className="text-center">
                        <div className="text-4xl mb-2">🐾</div>
                        <div className="text-sm">No Image</div>
                      </div>
                    </div>
                  )}

                  {/* Discount Badge */}
                  {hasDiscount && (
                    <span className="absolute top-3 left-3 bg-red-500 text-white text-xs px-2 py-1 rounded-full font-semibold shadow-lg">
                      -{v.discount}%
                    </span>
                  )}

                  {/* Action Buttons */}
                  <div className="absolute top-3 right-3 flex flex-col space-y-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <button className="p-2 bg-white rounded-full shadow-md hover:bg-purple-50 hover:text-purple-600 transition-colors">
                      <Heart className="h-4 w-4" />
                    </button>
                    <button className="p-2 bg-white rounded-full shadow-md hover:bg-purple-50 hover:text-purple-600 transition-colors">
                      <ShoppingCart className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2 group-hover:text-purple-600 transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-sm text-gray-500 mb-3 capitalize">
                    {product.product_category}
                  </p>

                  {/* Rating */}
                  <div className="flex items-center space-x-1 mb-3">
                    <div className="flex">
                      {renderStars(product.avg_rating || 0)}
                    </div>
                    <span className="text-sm text-gray-500">
                      ({product.total_reviews || 0})
                    </span>
                  </div>

                  {/* Price */}
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-xl font-bold text-purple-600">
                      SAR {salePrice?.toFixed(2) ?? "0.00"}
                    </span>
                    {hasDiscount && (
                      <span className="text-sm text-gray-500 line-through">
                        SAR {v.price.toFixed(2)}
                      </span>
                    )}
                  </div>

                  {/* Stock */}
                  <div className="flex items-center justify-between">
                    <p
                      className={`text-sm font-medium ${
                        v?.stock > 0 ? "text-green-600" : "text-red-600"
                      }`}
                    >
                      {v?.stock > 0 ? `${v.stock} in stock` : "Out of stock"}
                    </p>
                    <span className="text-xs text-gray-400">
                      {v?.stock > 0 ? "Free shipping" : ""}
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {/* View All Button */}
        <div className="text-center mt-8">
          <Link
            to="/products"
            className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold rounded-lg hover:from-purple-700 hover:to-blue-700 transition-all duration-300 hover:scale-105"
          >
            View All Products
            <ArrowRight className="h-4 w-4 ml-2" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ProductCarousel;