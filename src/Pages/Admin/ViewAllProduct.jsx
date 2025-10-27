import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { FaFileAlt } from 'react-icons/fa';
import {
  PlusIcon,
  EyeIcon,
  PencilIcon,
  TrashIcon,
  CubeIcon,
  TagIcon,
  StarIcon,
  PhotoIcon,
  MagnifyingGlassIcon,
  FunnelIcon,
  ChevronDownIcon
} from '@heroicons/react/24/outline';
import Badge from '../../components/Badge';
import Input from '../../components/Input';
import Select from '../../components/Select';

export default function ViewAllProducts() {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // filters
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedPetType, setSelectedPetType] = useState("all");
  const [stockFilter, setStockFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [sortBy, setSortBy] = useState("newest");
  const [showFilters, setShowFilters] = useState(false);

  // modal
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showModal, setShowModal] = useState(false);

  // Pet types and categories from DB
  const [petCategories, setPetCategories] = useState([]); // raw DB data
  const [categoryOptions, setCategoryOptions] = useState([]);

  // Fetch all products
  const fetchProducts = async () => {
    try {
      setLoading(true);
      const res = await axios.get("http://localhost:5000/api/products");
      setProducts(res.data);
    } catch (err) {
      console.error("❌ Failed to fetch products", err);
      toast.error("Failed to fetch products");
    } finally {
      setLoading(false);
    }
  };

  // Fetch pet categories (pet types + categories)
  const fetchPetCategories = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/pet-categories");
      setPetCategories(res.data);
    } catch (err) {
      console.error("❌ Failed to fetch pet categories", err);
      toast.error("Failed to fetch pet categories");
    }
  };

  useEffect(() => {
    fetchProducts();
    fetchPetCategories();
  }, []);

  // Handle Pet Type Change → update category options
  useEffect(() => {
    if (selectedPetType === "all") {
      setCategoryOptions([{ value: "all", label: "All Categories" }]);
      setSelectedCategory("all");
    } else {
      const pet = petCategories.find(p => p.pet_type === selectedPetType);
      if (pet) {
        const categories = pet.product_categories.map(c => ({ value: c.toLowerCase(), label: c }));
        setCategoryOptions([{ value: "all", label: "All Categories" }, ...categories]);
        setSelectedCategory("all");
      }
    }
  }, [selectedPetType, petCategories]);

  const handleAddProduct = () => navigate("/admin/add-product");

  const handleViewProduct = (product) => {
    setSelectedProduct(product);
    setShowModal(true);
  };

  const handleDeleteProduct = async (productId) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await axios.delete(`http://localhost:5000/api/products/${productId}`);
        fetchProducts();
        toast.success("Product deleted successfully");
      } catch (err) {
        console.error("❌ Failed to delete product", err);
        toast.error("Failed to delete product");
      }
    }
  };

  const handleStatusToggle = async (productId, currentStatus) => {
    try {
      const token = localStorage.getItem('token');
      await axios.patch(
        `http://localhost:5000/api/products/${productId}/status`,
        { is_active: !currentStatus },
        { headers: { 'Authorization': `Bearer ${token}` } }
      );
      setProducts(prev =>
        prev.map(product =>
          product._id === productId ? { ...product, is_active: !currentStatus } : product
        )
      );
      toast.success(`Product ${!currentStatus ? 'activated' : 'deactivated'} successfully`);
    } catch (error) {
      console.error('Error updating product status:', error);
      toast.error('Failed to update product status');
    }
  };

  // Pet Type options
  const petTypeOptions = [
    { value: "all", label: "All Pet Types" },
    ...petCategories.map(p => ({ value: p.pet_type, label: p.pet_type }))
  ];

  const stockOptions = [
    { value: "all", label: "All Stock Status" },
    { value: "in_stock", label: "In Stock" },
    { value: "out_of_stock", label: "Out of Stock" },
  ];

  const statusFilterOptions = [
    { value: 'all', label: 'All Status' },
    { value: 'active', label: 'Active Only' },
    { value: 'inactive', label: 'Inactive Only' }
  ];

  const sortOptions = [
    { value: "newest", label: "Newest First" },
    { value: "name", label: "Name A-Z" },
    { value: "price_low", label: "Price: Low to High" },
    { value: "price_high", label: "Price: High to Low" },
    { value: "stock", label: "Stock: High to Low" },
    { value: "rating", label: "Rating: High to Low" },
  ];

  // Apply Filters + Sorting
  const filteredProducts = products
    .filter(product => {
      const v = product.variants?.[0];
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.brand?.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesPetType = selectedPetType === "all" || product.pet_type_id?.pet_type === selectedPetType;
      const matchesCategory = selectedCategory === "all" || product.product_category === selectedCategory;
      const matchesStock = stockFilter === "all" ||
        (stockFilter === "in_stock" && v?.stock > 0) ||
        (stockFilter === "out_of_stock" && v?.stock === 0);
      const matchesStatus = statusFilter === "all" ||
        (statusFilter === "active" && product.is_active) ||
        (statusFilter === "inactive" && !product.is_active);
      return matchesSearch && matchesPetType && matchesCategory && matchesStock && matchesStatus;
    })
    .sort((a, b) => {
      const va = a.variants?.[0];
      const vb = b.variants?.[0];
      switch (sortBy) {
        case "name": return a.name.localeCompare(b.name);
        case "price_low": return (va?.price || 0) - (vb?.price || 0);
        case "price_high": return (vb?.price || 0) - (va?.price || 0);
        case "stock": return (vb?.stock || 0) - (va?.stock || 0);
        case "rating": return b.avg_rating - a.avg_rating;
        case "newest":
        default: return new Date(b.createdAt) - new Date(a.createdAt);
      }
    });

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
        <span className="ml-3 text-gray-600">Loading products...</span>
      </div>
    );
  }

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <ToastContainer position="top-right" autoClose={3000} />
      
      {/* Header Section */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 bg-purple-100 rounded-lg">
            <CubeIcon className="h-6 w-6 text-purple-600" />
          </div>
          <h1 className="text-3xl font-bold text-gray-800">Product Management</h1>
        </div>
        <p className="text-gray-600">Manage store inventory and product listings across all categories.</p>
        
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-6">
          <div className="bg-white p-4 rounded-xl shadow-sm border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Products</p>
                <p className="text-2xl font-bold text-gray-800">{products.length}</p>
              </div>
              <CubeIcon className="h-8 w-8 text-blue-500" />
            </div>
          </div>
          <div className="bg-white p-4 rounded-xl shadow-sm border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">In Stock</p>
                <p className="text-2xl font-bold text-green-600">{products.filter(p => p.stock > 0).length}</p>
              </div>
              <TagIcon className="h-8 w-8 text-green-500" />
            </div>
          </div>
          <div className="bg-white p-4 rounded-xl shadow-sm border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Out of Stock</p>
                <p className="text-2xl font-bold text-red-600">{products.filter(p => p.stock === 0).length}</p>
              </div>
              <TagIcon className="h-8 w-8 text-red-500" />
            </div>
          </div>
          <div className="bg-white p-4 rounded-xl shadow-sm border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Avg Rating</p>
                <p className="text-2xl font-bold text-yellow-600">
                  {(products.reduce((sum, p) => sum + (p.avg_rating || 0), 0) / products.length || 0).toFixed(1)}
                </p>
              </div>
              <StarIcon className="h-8 w-8 text-yellow-500" />
            </div>
          </div>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-xl shadow-sm border p-6 mb-6">
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Search */}
          <div className="flex-1">
            <div className="relative">
              <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <Input
                type="text"
                placeholder="Search products by name or brand..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
          
          {/* Filter Toggle */}
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <FunnelIcon className="h-5 w-5" />
            Filters
            <ChevronDownIcon className={`h-4 w-4 transition-transform ${showFilters ? 'rotate-180' : ''}`} />
          </button>
          
          {/* Add Product Button */}
          <button
            onClick={handleAddProduct}
            className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded-lg transition-colors font-medium"
          >
            <PlusIcon className="h-5 w-5" />
            Add Product
          </button>
        </div>
        
        {/* Expandable Filters */}
        {showFilters && (
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mt-4 pt-4 border-t">
            <Select
              options={categoryOptions}
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              placeholder="Category"
            />
            <Select
              options={petTypeOptions}
              value={selectedPetType}
              onChange={(e) => setSelectedPetType(e.target.value)}
              placeholder="Pet Type"
            />
            <Select
              options={stockOptions}
              value={stockFilter}
              onChange={(e) => setStockFilter(e.target.value)}
              placeholder="Stock Status"
            />
            <Select
              options={statusFilterOptions}
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              placeholder="Product Status"
            />
            <Select
              options={sortOptions}
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              placeholder="Sort By"
            />
          </div>
        )}
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
{filteredProducts.map((product) => {
  const v = product.variants?.[0]; // ✅ Always use first variant
  return (
    <div key={product._id} className="bg-white rounded-xl shadow-sm border hover:shadow-md transition-shadow duration-200">
      <div className="p-4">
        {/* Product Image */}
        <div className="relative mb-4">
          <div className="aspect-square bg-gray-100 rounded-lg overflow-hidden">
            {product.images && product.images.length > 0 ? (
              <img
                src={`http://localhost:5000/uploads/${product.images[0]}`}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <PhotoIcon className="h-12 w-12 text-gray-400" />
              </div>
            )}
          </div>
          {v?.discount > 0 && (
            <div className="absolute top-2 left-2 bg-red-500 text-white text-xs px-2 py-1 rounded-full font-semibold">
              -{v.discount}%
            </div>
          )}
          <div className="absolute top-2 right-2 flex gap-2">
            <button
              onClick={() => handleStatusToggle(product._id, product.is_active)}
              className={`px-2 py-1 rounded-full text-xs font-medium transition-colors ${
                product.is_active 
                  ? 'bg-green-100 text-green-800 hover:bg-green-200' 
                  : 'bg-red-100 text-red-800 hover:bg-red-200'
              }`}
            >
              {product.is_active ? 'Active' : 'Inactive'}
            </button>
          </div>
        </div>
        
        {/* Product Info */}
        <div className="space-y-2 mb-4">
          <h3 className="font-semibold text-gray-900 line-clamp-2">{product.name}</h3>
          <p className="text-sm text-gray-500">{product.brand}</p>
          <p className="text-sm text-gray-600 line-clamp-1">{product.product_category}</p>
          
          {/* Price and Rating */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-lg font-bold text-purple-600">
                RS {(v ? v.price - (v.price * (v.discount || 0) / 100) : 0).toFixed(2)}
              </span>
              {v?.discount > 0 && (
                <span className="text-sm text-gray-500 line-through">
                  RS {v.price}
                </span>
              )}
            </div>
            {product.avg_rating > 0 && (
              <div className="flex items-center gap-1">
                <StarIcon className="h-4 w-4 text-yellow-400 fill-current" />
                <span className="text-sm text-gray-600">{product.avg_rating.toFixed(1)}</span>
              </div>
            )}
          </div>
          
          {/* Stock, Weight, Reviews */}
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600">Stock: {v?.stock ?? "N/A"}</span>
            <span className="text-gray-600">Weight/Size: {v?.weight ?? "N/A"}</span>
            <span className="text-gray-600">Reviews: {product.total_reviews}</span>
          </div>
        </div>
        
        {/* Actions */}
        <div className="flex gap-2">
          <button
            onClick={() => handleViewProduct(product)}
            className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors text-sm font-medium"
          >
            <EyeIcon className="h-4 w-4" />
            View
          </button>
          <Link
            to={`/admin/update-product/${product._id}`}
            className="flex items-center justify-center px-3 py-2 bg-green-50 text-green-600 rounded-lg hover:bg-green-100 transition-colors"
          >
            <PencilIcon className="h-4 w-4" />
          </Link>
          <button
            onClick={() => handleDeleteProduct(product._id)}
            className="flex items-center justify-center px-3 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors"
          >
            <TrashIcon className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
})}
</div>
      
      {filteredProducts.length === 0 && (
        <div className="text-center py-12">
          <CubeIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No products found</h3>
          <p className="text-gray-500">Try adjusting your search or filter criteria.</p>
        </div>
      )}

      {/* Enhanced Product Detail Modal */}
      {showModal && selectedProduct && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-in fade-in duration-300">
          <div className="bg-white rounded-2xl shadow-2xl max-w-6xl w-full max-h-[95vh] overflow-hidden animate-in zoom-in-95 duration-300">
            {/* Modal Header with Gradient */}
            <div className="bg-gradient-to-r from-purple-600 to-blue-600 px-6 py-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
                    <CubeIcon className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-white">Product Details</h2>
                    <p className="text-purple-100 text-sm">Complete product information</p>
                  </div>
                </div>
                <button
                  onClick={() => setShowModal(false)}
                  className="p-2 hover:bg-white/20 rounded-lg transition-colors text-white"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Modal Content */}
            <div className="overflow-y-auto max-h-[calc(95vh-80px)]">
              <div className="p-6">
                {/* Product Overview Card */}
                <div className="bg-gradient-to-br from-gray-50 to-white rounded-xl p-6 mb-6 border border-gray-200">
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Enhanced Image Gallery */}
                    <div className="lg:col-span-1">
                      <div className="space-y-4">
                        <div className="relative group">
                          <div className="aspect-square bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl overflow-hidden shadow-lg">
                            {selectedProduct.images && selectedProduct.images.length > 0 ? (
                              <img
                                src={`http://localhost:5000/uploads/product/${selectedProduct.images[0]}`}
                                alt={selectedProduct.name}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center">
                                <PhotoIcon className="h-16 w-16 text-gray-400" />
                              </div>
                            )}
                          </div>
                          {selectedProduct.discount > 0 && (
                            <div className="absolute top-3 left-3 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg">
                              -{selectedProduct.discount}% OFF
                            </div>
                          )}
                        </div>
                        
                        {/* Thumbnail Gallery */}
                        {selectedProduct.images && selectedProduct.images.length > 1 && (
                          <div className="grid grid-cols-4 gap-2">
                            {selectedProduct.images.slice(1, 5).map((image, index) => (
                              <div key={index} className="aspect-square bg-gray-100 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                                <img
                                  src={`http://localhost:5000/uploads/${image}`}
                                  alt={`${selectedProduct.name} ${index + 2}`}
                                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-200"
                                />
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                    
                    {/* Product Information */}
                    <div className="lg:col-span-2 space-y-6">
                      {/* Title and Brand */}
                      <div>
                        <h3 className="text-3xl font-bold text-gray-900 mb-2">{selectedProduct.name}</h3>
                        <div className="flex items-center gap-3">
                          <span className="text-lg text-gray-600 font-medium">{selectedProduct.brand}</span>
                          <div className={`px-3 py-1 rounded-full text-sm font-medium ${
                            selectedProduct.is_active 
                              ? 'bg-green-100 text-green-800' 
                              : 'bg-red-100 text-red-800'
                          }`}>
                            {selectedProduct.is_active ? '🟢 Active' : '🔴 Inactive'}
                          </div>
                        </div>
                      </div>
                      
                      {/* Pricing Section - REMOVED */}
                      
                      {/* Rating and Reviews */}
                      {selectedProduct.avg_rating > 0 && (
                        <div className="bg-yellow-50 rounded-lg p-4 border border-yellow-200">
                          <div className="flex items-center gap-3">
                            <div className="flex items-center">
                              {[...Array(5)].map((_, i) => (
                                <StarIcon
                                  key={i}
                                  className={`h-6 w-6 ${
                                    i < Math.floor(selectedProduct.avg_rating)
                                      ? 'text-yellow-400 fill-current'
                                      : 'text-gray-300'
                                  }`}
                                />
                              ))}
                            </div>
                            <span className="text-xl font-bold text-yellow-600">{selectedProduct.avg_rating.toFixed(1)}</span>
                            <span className="text-gray-600">({selectedProduct.total_reviews} reviews)</span>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Product Details Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                  {/* Product Information Card */}
                  <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
                    <h4 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                      <TagIcon className="h-5 w-5 text-purple-600" />
                      Product Information
                    </h4>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-gray-50 rounded-lg p-3">
                        <span className="text-sm text-gray-500 block mb-1">Category</span>
                        <p className="font-semibold text-gray-900">{selectedProduct.product_category}</p>
                      </div>
                      <div className="bg-gray-50 rounded-lg p-3">
                        <span className="text-sm text-gray-500 block mb-1">Pet Type</span>
                        <p className="font-semibold text-gray-900">{selectedProduct.pet_type_id?.pet_type || 'N/A'}</p>
                      </div>
                      <div className="bg-gray-50 rounded-lg p-3">
                        <span className="text-sm text-gray-500 block mb-1">Stock</span>
                        <p className={`font-semibold ${
                          selectedProduct.stock > 10 ? 'text-green-600' : 
                          selectedProduct.stock > 0 ? 'text-yellow-600' : 'text-red-600'
                        }`}>
                          {selectedProduct.stock} units
                        </p>
                      </div>
                      <div className="bg-gray-50 rounded-lg p-3">
                        <span className="text-sm text-gray-500 block mb-1">Weight</span>
                        <p className="font-semibold text-gray-900">{selectedProduct.weight || 'N/A'}</p>
                      </div>
                    </div>
                  </div>

                  {/* Description Card */}
                  <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
                    <h4 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                      <FaFileAlt className="h-5 w-5 text-purple-600" />
                      Description
                    </h4>
                    <div className="bg-gray-50 rounded-lg p-4">
                      <p className="text-gray-700 leading-relaxed">
                        {selectedProduct.description || 'No description available for this product.'}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Tags Section */}
                {selectedProduct.tags && selectedProduct.tags.length > 0 && (
                  <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm mb-6">
                    <h4 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                      <TagIcon className="h-5 w-5 text-purple-600" />
                      Tags
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedProduct.tags.map((tag, index) => (
                        <span key={index} className="px-3 py-1 bg-gradient-to-r from-purple-100 to-blue-100 text-purple-800 text-sm rounded-full font-medium border border-purple-200">
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Variants Section */}
                {selectedProduct.variants && selectedProduct.variants.length > 0 && (
                  <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm mb-6">
                    <h4 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                      <CubeIcon className="h-5 w-5 text-purple-600" />
                      Product Variants
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {selectedProduct.variants.map((variant, index) => (
                        <div key={index} className="bg-gradient-to-r from-gray-50 to-white rounded-lg p-4 border border-gray-200 hover:shadow-md transition-shadow">
                          <div className="flex justify-between items-center">
                            <div>
                              <span className="font-semibold text-gray-900">
                                {variant.size || variant.color || `Variant ${index + 1}`}
                              </span>
                              {variant.color && <span className="text-gray-500 ml-2">• {variant.color}</span>}
                            </div>
                            <div className="text-right">
                              <div className="font-bold text-purple-600">RS {variant.price}</div>
                              <div className={`text-sm ${
                                variant.stock > 0 ? 'text-green-600' : 'text-red-600'
                              }`}>
                                {variant.stock} in stock
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Enhanced Modal Actions */}
              <div className="bg-gray-50 px-6 py-4 border-t border-gray-200">
                <div className="flex flex-col sm:flex-row gap-3">
                  <Link
                    to={`/admin/update-product/${selectedProduct._id}`}
                    className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-green-600 to-green-700 text-white rounded-lg hover:from-green-700 hover:to-green-800 transition-all duration-200 font-medium shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                  >
                    <PencilIcon className="h-5 w-5" />
                    Edit Product
                  </Link>
                  <button
                    onClick={() => {
                      handleDeleteProduct(selectedProduct._id);
                      setShowModal(false);
                    }}
                    className="px-6 py-3 bg-gradient-to-r from-red-600 to-red-700 text-white rounded-lg hover:from-red-700 hover:to-red-800 transition-all duration-200 font-medium shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                  >
                    <TrashIcon className="h-5 w-5 inline mr-2" />
                    Delete Product
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}