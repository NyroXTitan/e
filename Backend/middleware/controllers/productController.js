const Product = require("../../models/Product");
const Category = require("../../models/Category");

exports.createProduct = async (req, res) => {
  try {
    console.log('=== Product Creation Debug ===');
    console.log('Request body:', req.body);
    console.log('Files:', req.files);
    console.log('Raw tags:', req.body.tags);
    console.log('Raw variants:', req.body.variants);
    const {
      name,
      brand,
      pet_type_id,
      product_category,
      description,
      season,
      is_active,
      added_by_admin_id
    } = req.body;

    // Parse JSON fields with error handling
    // Enhanced tags parsing with better error handling
    let tags = [];
    
    console.log('Raw tags received:', JSON.stringify(req.body.tags));
    console.log('Tags type:', typeof req.body.tags);
    
    try {
      if (req.body.tags) {
        const trimmedTags = req.body.tags.trim();
        if (trimmedTags === '' || trimmedTags === '[]') {
          tags = [];
        } else {
          tags = JSON.parse(trimmedTags);
        }
        
        // Validate that tags is an array
        if (!Array.isArray(tags)) {
          console.log('Tags is not an array:', tags);
          tags = [];
        }
        
        // Sanitize tags
        tags = tags
          .filter(tag => typeof tag === 'string')
          .map(tag => tag.trim())
          .filter(tag => tag.length > 0)
          .slice(0, 10); // Limit to 10 tags
          
        console.log('Processed tags:', JSON.stringify(tags));
      }
    } catch (e) {
      console.error('Tags parsing error:', e.message);
      console.error('Raw tags that caused error:', req.body.tags);
      // Instead of returning error, default to empty array
      tags = [];
    }
    let variants = [];
    
    try {
      variants = req.body.variants ? JSON.parse(req.body.variants) : [];
    } catch (e) {
      console.error('Variants parsing error:', e);
      return res.status(400).json({ message: "Invalid variants format. Expected JSON array." });
    }

    // Handle uploaded images with folder structure
    const images = req.files ? req.files.map(file => {
      const folder = req.body.upload_type || 'product';
      return `${folder}/${file.filename}`;
    }) : [];

    // Validate required fields
    if (!name || !pet_type_id || !product_category) {
      return res.status(400).json({ message: "Please fill in all required fields" });
    }

    // Validate variants
    if (!variants || variants.length === 0) {
      console.log('Validation Error: No variants provided');
      return res.status(400).json({ message: "At least one variant is required" });
    }
    
    console.log('Validating variants:', variants);
    const invalidVariant = variants.find(v => !v.weight || !v.price || !v.stock);
    if (invalidVariant) {
      console.log('Invalid variant found:', invalidVariant);
      console.log('Missing fields:', {
        weight: !invalidVariant.weight,
        price: !invalidVariant.price,
        stock: !invalidVariant.stock
      });
      return res.status(400).json({ message: "Each variant must have Weight, Price, and Stock" });
    }
    
    // Validate category
    console.log('Validating category - pet_type_id:', pet_type_id);
    const category = await Category.findById(pet_type_id);
    if (!category) {
      console.log('Category not found for pet_type_id:', pet_type_id);
      return res.status(400).json({ message: "Invalid pet type" });
    }
    
    console.log('Category found:', category.name, 'Available categories:', category.product_categories);
    if (!category.product_categories.includes(product_category)) {
      console.log('Product category not found in pet type:', product_category);
      return res.status(400).json({ message: "Invalid product category" });
    }

    // Create product object
    const productData = {
      name,
      brand,
      pet_type_id,
      product_category,
      tags,
      description,
      season,
      images,
      is_active: is_active === 'true',
      variants,
      added_by_admin_id
    };

    const product = new Product(productData);
    await product.save();
    res.status(201).json(product);
  } catch (error) {
    console.error('=== Product Creation Error ===');
    console.error('Error details:', error);
    console.error('Stack trace:', error.stack);
    console.error('Request body:', req.body);
    res.status(500).json({ message: error.message, details: error.stack });
  }
};

exports.getAllProducts = async (req, res) => {
  try {
    const products = await Product.find({ is_deleted: false })
      .populate("pet_type_id", "pet_type")
      .populate("added_by_admin_id", "admin_name");
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id)
      .populate("pet_type_id", "pet_type")
      .populate("added_by_admin_id", "admin_name");
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateProduct = async (req, res) => {
  try {
    const {
      name,
      brand,
      pet_type_id,
      product_category,
      description,
      season,
      is_active
    } = req.body;

    // Parse JSON fields
    const tags = req.body.tags ? JSON.parse(req.body.tags) : undefined;
    const variants = req.body.variants ? JSON.parse(req.body.variants) : undefined;
    const existingImages = req.body.existingImages ? JSON.parse(req.body.existingImages) : undefined;

    // Handle uploaded images
    const newImages = req.files ? req.files.map(file => file.filename) : [];
    const images = existingImages ? [...existingImages, ...newImages] : newImages;

    // Validate category if provided
    if (pet_type_id) {
      const category = await Category.findById(pet_type_id);
      if (!category) return res.status(400).json({ message: "Invalid pet type" });
      if (product_category && !category.product_categories.includes(product_category)) {
        return res.status(400).json({ message: "Invalid product category" });
      }
    }

    // Validate variants if provided
    if (variants && variants.length > 0) {
      const invalidVariant = variants.find(v => !v.weight || !v.price || !v.stock);
      if (invalidVariant) {
        return res.status(400).json({ message: "Each variant must have Weight, Price, and Stock" });
      }
    }

    // Build update object
    const updateData = {};
    if (name !== undefined) updateData.name = name;
    if (brand !== undefined) updateData.brand = brand;
    if (pet_type_id !== undefined) updateData.pet_type_id = pet_type_id;
    if (product_category !== undefined) updateData.product_category = product_category;
    if (tags !== undefined) updateData.tags = tags;
    if (description !== undefined) updateData.description = description;
    if (season !== undefined) updateData.season = season;
    if (is_active !== undefined) updateData.is_active = is_active === 'true';
    if (variants !== undefined) updateData.variants = variants;
    if (images.length > 0) updateData.images = images;

    const product = await Product.findByIdAndUpdate(req.params.id, updateData, { new: true });
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json(product);
  } catch (error) {
    console.error('Product update error:', error);
    res.status(500).json({ message: error.message });
  }
};

exports.deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      { is_deleted: true },
      { new: true }
    );
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json({ message: "Product deleted (soft delete)" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getProductsByCategory = async (req, res) => {
  try {
    const products = await Product.find({
      pet_type_id: req.params.categoryId,
      is_deleted: false
    });
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.searchProducts = async (req, res) => {
  try {
    const query = req.params.query;
    const products = await Product.find({
      name: { $regex: query, $options: "i" },
      is_deleted: false
    });
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
exports.toggleProductStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { is_active } = req.body;

    const product = await Product.findByIdAndUpdate(
      id,
      { is_active },
      { new: true }
    );

    if (!product) return res.status(404).json({ message: "Product not found" });

    res.json({ message: "Status updated successfully", product });
  } catch (error) {
    console.error("Error toggling product status:", error);
    res.status(500).json({ message: error.message });
  }
};