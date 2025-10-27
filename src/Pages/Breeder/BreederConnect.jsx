import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
  MagnifyingGlassIcon,
  FunnelIcon,
  HeartIcon,
  MapPinIcon,
  CalendarIcon,
  UserIcon,
  PhoneIcon,
  EnvelopeIcon,
  StarIcon,
  AdjustmentsHorizontalIcon,
  XMarkIcon,
  EyeIcon
} from '@heroicons/react/24/outline';
import { HeartIcon as HeartSolidIcon } from '@heroicons/react/24/solid';
import Badge from '../../components/Badge';
import Input from '../../components/Input';
import Select from '../../components/Select';

const BreederConnect = () => {
  // State management
  const [sellers, setSellers] = useState([]);
  const [filteredPets, setFilteredPets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [favorites, setFavorites] = useState([]);
  const [selectedPet, setSelectedPet] = useState(null);
  const [showFilters, setShowFilters] = useState(false);
  const [showContactModal, setShowContactModal] = useState(false);
  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' });
  
  // Categories and pet types from database
  const [categories, setCategories] = useState([]);
  const [petTypeOptions, setPetTypeOptions] = useState([]);
  
  // Filter states
  const [filters, setFilters] = useState({
    breed: '',
    gender: '',
    ageRange: '',
    petType: '',
    location: '',
    healthStatus: 'all'
  });
  
  // Sorting state
  const [sortBy, setSortBy] = useState('newest');
  
  // Available filter options
  const genderOptions = [
    { value: '', label: 'All Genders' },
    { value: 'male', label: 'Male' },
    { value: 'female', label: 'Female' }
  ];
  
  const ageRangeOptions = [
    { value: '', label: 'All Ages' },
    { value: '0-1', label: '0-1 years' },
    { value: '1-3', label: '1-3 years' },
    { value: '3-5', label: '3-5 years' },
    { value: '5+', label: '5+ years' }
  ];
  
  const sortOptions = [
    { value: 'newest', label: 'Newest First' },
    { value: 'oldest', label: 'Oldest First' },
    { value: 'age-asc', label: 'Age: Young to Old' },
    { value: 'age-desc', label: 'Age: Old to Young' },
    { value: 'breed', label: 'Breed A-Z' }
  ];

  // Fetch categories and create pet type options
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/categories');
        setCategories(response.data);
        
        // Create pet type options from categories
        const petTypes = response.data.map(category => ({
          value: category.pet_type,
          label: category.pet_type.charAt(0).toUpperCase() + category.pet_type.slice(1)
        }));
        
        // Add "All Pet Types" option at the beginning
        setPetTypeOptions([
          { value: '', label: 'All Pet Types' },
          ...petTypes
        ]);
      } catch (error) {
        console.error('Error fetching categories:', error);
      }
    };
    
    fetchCategories();
  }, []);

  // Fetch sellers and their pets
  useEffect(() => {
    const fetchSellers = async () => {
      try {
        setLoading(true);
        const response = await axios.get('http://localhost:5000/api/sellers');
        setSellers(response.data);
        
        // Extract all approved pets from all sellers
        const allPets = [];
        response.data.forEach(seller => {
          if (seller.isVerified && seller.register_pet) {
            seller.register_pet.forEach((pet, index) => {
              if (pet.status === 'approved') {
                allPets.push({
                  ...pet,
                  sellerId: seller._id,
                  sellerName: seller.name,
                  sellerEmail: seller.email,
                  sellerPhone: seller.phone,
                  sellerAddress: seller.address,
                  sellerProfileImage: seller.profile_image,
                  petIndex: index,
                  uniqueId: `${seller._id}-${index}`
                });
              }
            });
          }
        });
        
        setFilteredPets(allPets);
      } catch (error) {
        console.error('Error fetching sellers:', error);
      } finally {
        setLoading(false);
      }
    };
    
    fetchSellers();
  }, []);

  // Load favorites from localStorage
  useEffect(() => {
    const savedFavorites = JSON.parse(localStorage.getItem('petFavorites') || '[]');
    setFavorites(savedFavorites);
  }, []);

  // Apply filters and search
  useEffect(() => {
    let filtered = sellers.flatMap(seller => {
      if (!seller.isVerified || !seller.register_pet) return [];
      
      return seller.register_pet
        .map((pet, index) => ({
          ...pet,
          sellerId: seller._id,
          sellerName: seller.name,
          sellerEmail: seller.email,
          sellerPhone: seller.phone,
          sellerAddress: seller.address,
          sellerProfileImage: seller.profile_image,
          petIndex: index,
          uniqueId: `${seller._id}-${index}`
        }))
        .filter(pet => pet.status === 'approved');
    });

    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(pet => 
        pet.breed.toLowerCase().includes(searchTerm.toLowerCase()) ||
        pet.pet_type.toLowerCase().includes(searchTerm.toLowerCase()) ||
        pet.sellerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        pet.descriptions.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Apply filters
    if (filters.breed) {
      filtered = filtered.filter(pet => 
        pet.breed.toLowerCase().includes(filters.breed.toLowerCase())
      );
    }
    
    if (filters.gender) {
      filtered = filtered.filter(pet => pet.gender === filters.gender);
    }
    
    if (filters.petType) {
      filtered = filtered.filter(pet => 
        pet.pet_type.toLowerCase() === filters.petType.toLowerCase()
      );
    }
    
    if (filters.location) {
      filtered = filtered.filter(pet => 
        pet.sellerAddress.toLowerCase().includes(filters.location.toLowerCase())
      );
    }
    
    if (filters.ageRange) {
      const [min, max] = filters.ageRange.split('-').map(Number);
      if (filters.ageRange === '5+') {
        // 5+ years = 60+ months
        filtered = filtered.filter(pet => pet.age >= 60);
      } else {
        // Convert years to months for filtering
        const minMonths = min * 12;
        const maxMonths = max * 12;
        filtered = filtered.filter(pet => pet.age >= minMonths && pet.age <= maxMonths);
      }
    }

    // Apply sorting
    switch (sortBy) {
      case 'oldest':
        filtered.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
        break;
      case 'age-asc':
        filtered.sort((a, b) => a.age - b.age);
        break;
      case 'age-desc':
        filtered.sort((a, b) => b.age - a.age);
        break;
      case 'breed':
        filtered.sort((a, b) => a.breed.localeCompare(b.breed));
        break;
      default: // newest
        filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }

    setFilteredPets(filtered);
  }, [sellers, searchTerm, filters, sortBy]);

  // Toggle favorite
  const toggleFavorite = (petId) => {
    const newFavorites = favorites.includes(petId)
      ? favorites.filter(id => id !== petId)
      : [...favorites, petId];
    
    setFavorites(newFavorites);
    localStorage.setItem('petFavorites', JSON.stringify(newFavorites));
  };

  // Handle contact form
  const handleContactSubmit = (e) => {
    e.preventDefault();
    // Here you would typically send the contact form to your backend
    alert(`Contact request sent to ${selectedPet?.sellerName}!`);
    setShowContactModal(false);
    setContactForm({ name: '', email: '', message: '' });
  };

  // Clear all filters
  const clearFilters = () => {
    setFilters({
      breed: '',
      gender: '',
      ageRange: '',
      petType: '',
      location: '',
      healthStatus: 'all'
    });
    setSearchTerm('');
  };

  // Format age from months to years and months
  const formatAge = (months) => {
    if (!months || months === 0) return 'Not specified';
    
    const years = Math.floor(months / 12);
    const remainingMonths = months % 12;
    
    if (years === 0) {
      return `${remainingMonths} ${remainingMonths === 1 ? 'month' : 'months'}`;
    } else if (remainingMonths === 0) {
      return `${years} ${years === 1 ? 'year' : 'years'}`;
    } else {
      return `${years} ${years === 1 ? 'year' : 'years'} ${remainingMonths} ${remainingMonths === 1 ? 'month' : 'months'}`;
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-purple-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading breeding partners...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50">
      {/* Header */}
      <div className="relative overflow-hidden bg-gradient-to-r from-purple-600 via-pink-600 to-purple-700 shadow-xl">
        <div className="absolute inset-0 bg-black opacity-10"></div>
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-purple-600/20 to-pink-600/20"></div>
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -translate-y-48 translate-x-48"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/5 rounded-full translate-y-32 -translate-x-32"></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center justify-between">
            <div className="text-white">
              <h1 className="text-3xl md:text-4xl font-bold mb-3 bg-gradient-to-r from-white to-purple-100 bg-clip-text text-transparent">
                Breeder Connect
              </h1>
              <p className="text-lg text-purple-100 mb-4">Find the perfect breeding partner for your beloved pets</p>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-3 py-1.5">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                  <span className="text-sm font-medium">{filteredPets.length} pets available</span>
                </div>
                <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-3 py-1.5">
                  <HeartIcon className="h-4 w-4" />
                  <span className="text-sm font-medium">{favorites.length} favorites</span>
                </div>
              </div>
            </div>
            <div className="hidden lg:block">
              <div className="w-24 h-24 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center">
                <HeartIcon className="h-12 w-12 text-white/80" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 -mt-8">
        {/* Search and Filter Bar */}
        <div className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl border border-white/20 p-6 mb-6 transform transition-all duration-300 hover:shadow-2xl">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search */}
            <div className="flex-1">
              <div className="relative group">
                <MagnifyingGlassIcon className="h-5 w-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-purple-400 group-focus-within:text-purple-600 transition-colors duration-200" />
                <Input
                  type="text"
                  placeholder="Search by breed, pet type, or seller name..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-12 pr-4 py-3 text-base border-2 border-purple-100 rounded-xl focus:border-purple-500 focus:ring-2 focus:ring-purple-100 transition-all duration-200 bg-white/50 backdrop-blur-sm"
                />
              </div>
            </div>
            
            {/* Sort */}
            <div className="w-full lg:w-48">
              <Select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                options={sortOptions}
                className="py-3 text-base border-2 border-purple-100 rounded-xl focus:border-purple-500 focus:ring-2 focus:ring-purple-100 transition-all duration-200 bg-white/50 backdrop-blur-sm"
              />
            </div>
            
            {/* Filter Toggle */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`group flex items-center gap-2 px-4 py-3 rounded-xl border-2 transition-all duration-300 transform hover:scale-105 ${
                showFilters 
                  ? 'bg-gradient-to-r from-purple-500 to-pink-500 border-purple-500 text-white shadow-lg shadow-purple-200'
                  : 'bg-white/50 backdrop-blur-sm border-purple-200 text-purple-700 hover:bg-purple-50 hover:border-purple-300'
              }`}
            >
              <FunnelIcon className={`h-4 w-4 transition-transform duration-200 ${showFilters ? 'rotate-180' : ''}`} />
              <span className="font-semibold text-sm">Filters</span>
            </button>
          </div>

          {/* Expandable Filters */}
          <div className={`overflow-hidden transition-all duration-500 ease-in-out ${showFilters ? 'max-h-96 opacity-100 mt-8 pt-8 border-t border-purple-100' : 'max-h-0 opacity-0'}`}>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-purple-700 mb-3">Breed</label>
                <Input
                  type="text"
                  placeholder="Enter breed"
                  value={filters.breed}
                  onChange={(e) => setFilters({...filters, breed: e.target.value})}
                  className="py-3 border-2 border-purple-100 rounded-xl focus:border-purple-500 focus:ring-2 focus:ring-purple-100 transition-all duration-200"
                />
              </div>
              
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-purple-700 mb-3">Gender</label>
                <Select
                  value={filters.gender}
                  onChange={(e) => setFilters({...filters, gender: e.target.value})}
                  options={genderOptions}
                  className="py-3 border-2 border-purple-100 rounded-xl focus:border-purple-500 focus:ring-2 focus:ring-purple-100 transition-all duration-200"
                />
              </div>
              
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-purple-700 mb-3">Age Range</label>
                <Select
                  value={filters.ageRange}
                  onChange={(e) => setFilters({...filters, ageRange: e.target.value})}
                  options={ageRangeOptions}
                  className="py-3 border-2 border-purple-100 rounded-xl focus:border-purple-500 focus:ring-2 focus:ring-purple-100 transition-all duration-200"
                />
              </div>
              
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-purple-700 mb-3">Pet Type</label>
                <Select
                  value={filters.petType}
                  onChange={(e) => setFilters({...filters, petType: e.target.value})}
                  options={petTypeOptions}
                  className="py-3 border-2 border-purple-100 rounded-xl focus:border-purple-500 focus:ring-2 focus:ring-purple-100 transition-all duration-200"
                />
              </div>
              
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-purple-700 mb-3">Location</label>
                <Input
                  type="text"
                  placeholder="Enter city/area"
                  value={filters.location}
                  onChange={(e) => setFilters({...filters, location: e.target.value})}
                  className="py-3 border-2 border-purple-100 rounded-xl focus:border-purple-500 focus:ring-2 focus:ring-purple-100 transition-all duration-200"
                />
              </div>
            </div>
            
            <div className="mt-8 flex justify-end">
              <button
                onClick={clearFilters}
                className="group flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-red-500 to-pink-500 text-white rounded-xl hover:from-red-600 hover:to-pink-600 transition-all duration-200 transform hover:scale-105 shadow-lg shadow-red-200"
              >
                <XMarkIcon className="h-4 w-4 group-hover:rotate-90 transition-transform duration-200" />
                <span className="font-semibold">Clear all filters</span>
              </button>
            </div>
          </div>
        </div>

        {/* Pet Grid */}
        {filteredPets.length === 0 ? (
          <div className="text-center py-20">
            <div className="relative">
              <div className="text-8xl mb-8 animate-bounce">🐾</div>
              <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full blur-3xl opacity-20 animate-pulse"></div>
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-4">No pets found</h3>
            <p className="text-gray-600 text-lg mb-8">Try adjusting your search criteria or filters to find the perfect breeding partner.</p>
            <button
              onClick={clearFilters}
              className="px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl hover:from-purple-600 hover:to-pink-600 transition-all duration-200 transform hover:scale-105 shadow-lg shadow-purple-200 font-semibold"
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredPets.map((pet, index) => (
              <div 
                key={pet.uniqueId} 
                className="group bg-white/80 backdrop-blur-sm rounded-xl shadow-lg border border-white/20 hover:shadow-xl hover:shadow-purple-200/50 transition-all duration-300 transform hover:-translate-y-1 overflow-hidden"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Pet Image */}
                <div className="relative overflow-hidden">
                  <div className="aspect-w-16 aspect-h-12 bg-gradient-to-br from-purple-100 to-pink-100 rounded-t-xl overflow-hidden">
                    {pet.images && pet.images.length > 0 ? (
                      <img
                        src={pet.images[0]}
                        alt={`${pet.breed} ${pet.pet_type}`}
                        className="w-full h-40 object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    ) : (
                      <div className="w-full h-40 bg-gradient-to-br from-purple-100 to-pink-100 flex items-center justify-center">
                        <span className="text-4xl animate-pulse">🐾</span>
                      </div>
                    )}
                  </div>
                  
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  
                  {/* Favorite Button */}
                  <button
                    onClick={() => toggleFavorite(pet.uniqueId)}
                    className="absolute top-4 right-4 p-3 bg-white/90 backdrop-blur-sm rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-110"
                  >
                    {favorites.includes(pet.uniqueId) ? (
                      <HeartSolidIcon className="h-6 w-6 text-red-500 animate-pulse" />
                    ) : (
                      <HeartIcon className="h-6 w-6 text-gray-400 group-hover:text-red-400 transition-colors duration-200" />
                    )}
                  </button>
                  
                  {/* Status Badge */}
                  <div className="absolute top-4 left-4">
                    <div className="bg-gradient-to-r from-green-500 to-emerald-500 text-white px-3 py-1 rounded-full text-xs font-semibold shadow-lg">
                      Available
                    </div>
                  </div>
                  
                  {/* Image Count Badge */}
                  {pet.images && pet.images.length > 1 && (
                    <div className="absolute bottom-4 right-4">
                      <div className="bg-black/50 backdrop-blur-sm text-white text-xs px-2 py-1 rounded-full">
                        +{pet.images.length - 1} more
                      </div>
                    </div>
                  )}
                </div>

                {/* Pet Info */}
                <div className="p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="text-lg font-bold text-gray-900 mb-1">{pet.breed}</h3>
                      <p className="text-sm text-purple-600 font-medium">{pet.pet_type}</p>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center gap-1 text-xs text-gray-600 bg-purple-50 px-2 py-1 rounded-full">
                        <CalendarIcon className="h-3 w-3 text-purple-500" />
                        <span className="font-medium">{formatAge(pet.age)}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-6 h-6 bg-gradient-to-r from-pink-100 to-purple-100 rounded-full flex items-center justify-center">
                      <UserIcon className="h-3 w-3 text-purple-600" />
                    </div>
                    <span className="text-sm text-gray-700 font-medium capitalize">{pet.gender}</span>
                  </div>
                  
                  {pet.sellerAddress && (
                    <div className="flex items-center gap-2 mb-3">
                      <MapPinIcon className="h-3 w-3 text-gray-400" />
                      <span className="text-xs text-gray-600 truncate">{pet.sellerAddress}</span>
                    </div>
                  )}
                  
                  {pet.descriptions && (
                    <p className="text-xs text-gray-600 mb-3 line-clamp-2 leading-relaxed">{pet.descriptions}</p>
                  )}
                  
                  {/* Seller Info */}
                  <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-3 mb-4">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                        <UserIcon className="h-4 w-4 text-white" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-gray-900">{pet.sellerName}</p>
                        <div className="flex items-center gap-1">
                          <StarIcon className="h-2 w-2 text-yellow-400 fill-current" />
                          <span className="text-xs text-purple-600 font-medium">Verified Breeder</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Action Buttons */}
                  <div className="flex gap-2">
                    <button
                      onClick={() => setSelectedPet(pet)}
                      className="flex-1 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-2 rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all duration-200 text-xs font-semibold flex items-center justify-center gap-1 transform hover:scale-105 shadow-md shadow-purple-200"
                    >
                      <EyeIcon className="h-3 w-3" />
                      View Details
                    </button>
                    <button
                      onClick={() => {
                        setSelectedPet(pet);
                        setShowContactModal(true);
                      }}
                      className="bg-white border-2 border-purple-200 text-purple-700 px-4 py-2 rounded-lg hover:bg-purple-50 hover:border-purple-300 transition-all duration-200 text-xs font-semibold transform hover:scale-105"
                    >
                      Contact
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Pet Detail Modal */}
      {selectedPet && !showContactModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-in fade-in duration-300">
          <div className="bg-white/95 backdrop-blur-lg rounded-2xl max-w-4xl w-full max-h-[85vh] overflow-y-auto shadow-2xl border border-white/20 animate-in slide-in-from-bottom-4 duration-500">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
                    {selectedPet.breed} - {selectedPet.pet_type}
                  </h2>
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-2 bg-purple-100 px-2 py-1 rounded-full">
                      <CalendarIcon className="h-3 w-3 text-purple-600" />
                      <span className="text-xs font-medium text-purple-700">{formatAge(selectedPet.age)}</span>
                    </div>
                    <div className="flex items-center gap-2 bg-pink-100 px-2 py-1 rounded-full">
                      <UserIcon className="h-3 w-3 text-pink-600" />
                      <span className="text-xs font-medium text-pink-700 capitalize">{selectedPet.gender}</span>
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedPet(null)}
                  className="p-2 hover:bg-gray-100 rounded-full transition-all duration-200 transform hover:scale-110"
                >
                  <XMarkIcon className="h-5 w-5 text-gray-400" />
                </button>
              </div>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Images */}
                <div>
                  {selectedPet.images && selectedPet.images.length > 0 ? (
                    <div className="space-y-3">
                      <div className="relative">
                        <img
                          src={selectedPet.images[0]}
                          alt={`${selectedPet.breed}`}
                          className="w-full h-56 object-contain bg-gray-50 rounded-lg border"
                        />
                      </div>
                      {selectedPet.images.length > 1 && (
                        <div className="grid grid-cols-3 gap-2">
                          {selectedPet.images.slice(1, 4).map((img, idx) => (
                            <div key={idx} className="relative">
                              <img
                                src={img}
                                alt={`${selectedPet.breed} ${idx + 2}`}
                                className="w-full h-16 object-contain bg-gray-50 rounded border"
                              />
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="w-full h-56 bg-gray-200 rounded-lg flex items-center justify-center">
                      <span className="text-4xl">🐾</span>
                    </div>
                  )}
                </div>
                
                {/* Details */}
                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">Pet Information</h3>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-gray-600 text-sm">Breed:</span>
                        <span className="font-medium text-sm">{selectedPet.breed}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600 text-sm">Type:</span>
                        <span className="font-medium text-sm">{selectedPet.pet_type}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600 text-sm">Gender:</span>
                        <span className="font-medium text-sm capitalize">{selectedPet.gender}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600 text-sm">Age:</span>
                        <span className="font-medium text-sm">{formatAge(selectedPet.age)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600 text-sm">Health Status:</span>
                        <Badge text={selectedPet.medical_report ? 'Certified' : 'Pending'} status={selectedPet.medical_report ? 'delivered' : 'pending'} />
                      </div>
                    </div>
                  </div>
                  
                  {selectedPet.descriptions && (
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">Description</h3>
                      <p className="text-gray-600 text-sm">{selectedPet.descriptions}</p>
                    </div>
                  )}
                  
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">Breeder Information</h3>
                    <div className="bg-gray-50 rounded-lg p-3 space-y-2">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                          <UserIcon className="h-5 w-5 text-purple-600" />
                        </div>
                        <div>
                          <p className="font-medium text-gray-900 text-sm">{selectedPet.sellerName}</p>
                          <div className="flex items-center gap-1">
                            <StarIcon className="h-3 w-3 text-yellow-400 fill-current" />
                            <span className="text-xs text-gray-600">Verified Breeder</span>
                          </div>
                        </div>
                      </div>
                      
                      {selectedPet.sellerAddress && (
                        <div className="flex items-center gap-2">
                          <MapPinIcon className="h-3 w-3 text-gray-400" />
                          <span className="text-xs text-gray-600">{selectedPet.sellerAddress}</span>
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <div className="flex gap-3">
                    <button
                      onClick={() => {
                        setShowContactModal(true);
                      }}
                      className="flex-1 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-3 rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all duration-200 font-semibold text-sm transform hover:scale-105 shadow-lg shadow-purple-200"
                    >
                      Contact Breeder
                    </button>
                    <button
                      onClick={() => toggleFavorite(selectedPet.uniqueId)}
                      className={`px-6 py-3 rounded-lg border-2 transition-all duration-200 font-semibold text-sm transform hover:scale-105 ${
                        favorites.includes(selectedPet.uniqueId)
                          ? 'bg-red-50 border-red-200 text-red-700 hover:bg-red-100'
                          : 'bg-white border-purple-200 text-purple-700 hover:bg-purple-50 hover:border-purple-300'
                      }`}
                    >
                      {favorites.includes(selectedPet.uniqueId) ? '❤️ Remove' : '🤍 Add'}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Contact Modal */}
      {showContactModal && selectedPet && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-in fade-in duration-300">
          <div className="bg-white/95 backdrop-blur-lg rounded-2xl max-w-md w-full max-h-[80vh] overflow-y-auto shadow-2xl border border-white/20 animate-in slide-in-from-bottom-4 duration-500">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">Contact Breeder</h2>
                <button
                  onClick={() => {
                    setShowContactModal(false);
                    setSelectedPet(null);
                  }}
                  className="p-2 hover:bg-gray-100 rounded-full transition-all duration-200 transform hover:scale-110"
                >
                  <XMarkIcon className="h-5 w-5 text-gray-400" />
                </button>
              </div>
              
              <div className="mb-6">
                <div className="flex items-center gap-3 p-3 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl border border-purple-100">
                  <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                    <UserIcon className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 text-sm">{selectedPet.sellerName}</p>
                    <p className="text-xs text-purple-600 font-medium">{selectedPet.breed} - {selectedPet.pet_type}</p>
                  </div>
                </div>
              </div>
              
              <form onSubmit={handleContactSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-purple-700 mb-2">Your Name</label>
                  <Input
                    type="text"
                    placeholder="Enter your name"
                    value={contactForm.name}
                    onChange={(e) => setContactForm({...contactForm, name: e.target.value})}
                    className="py-2 border-2 border-purple-100 rounded-lg focus:border-purple-500 focus:ring-2 focus:ring-purple-100 transition-all duration-200"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-semibold text-purple-700 mb-2">Your Email</label>
                  <Input
                    type="email"
                    placeholder="Enter your email"
                    value={contactForm.email}
                    onChange={(e) => setContactForm({...contactForm, email: e.target.value})}
                    className="py-2 border-2 border-purple-100 rounded-lg focus:border-purple-500 focus:ring-2 focus:ring-purple-100 transition-all duration-200"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-semibold text-purple-700 mb-2">Message</label>
                  <textarea
                    placeholder="I'm interested in your pet for breeding purposes..."
                    value={contactForm.message}
                    onChange={(e) => setContactForm({...contactForm, message: e.target.value})}
                    rows={3}
                    className="w-full px-3 py-2 border-2 border-purple-100 rounded-lg focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-100 transition-all duration-200 resize-none"
                    required
                  />
                </div>
                
                <div className="flex gap-3 pt-4">
                  <button
                    type="button"
                    onClick={() => {
                      setShowContactModal(false);
                      setSelectedPet(null);
                    }}
                    className="flex-1 bg-white border-2 border-gray-200 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 hover:border-gray-300 transition-all duration-200 font-semibold text-sm transform hover:scale-105"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-2 rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all duration-200 font-semibold text-sm transform hover:scale-105 shadow-lg shadow-purple-200"
                  >
                    Send Message
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BreederConnect;