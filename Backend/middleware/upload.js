const multer = require('multer');
const path = require('path');
const fs = require('fs');

// Create organized directory structure
const createUploadDirs = () => {
  const baseDir = path.join(__dirname, '../uploads');
  const dirs = ['product', 'pet', 'profile', 'category'];
  
  dirs.forEach(dir => {
    const dirPath = path.join(baseDir, dir);
    if (!fs.existsSync(dirPath)) {
      fs.mkdirSync(dirPath, { recursive: true });
    }
  });
};

// Initialize directories
createUploadDirs();

// Configure storage with dynamic folder selection
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    // Determine folder based on upload type and field name
    let folder = 'product'; // default
    
    if (req.body.upload_type) {
      folder = req.body.upload_type;
    } else if (file.fieldname === 'profile_image') {
      // Profile images go to profile folder
      folder = 'profile';
    } else if (req.originalUrl.includes('/products')) {
      folder = 'product';
    } else if (req.originalUrl.includes('/pets')) {
      folder = 'pet';
    } else if (req.originalUrl.includes('/sellers')) {
      folder = 'profile';
    } else if (req.originalUrl.includes('/customers')) {
      folder = 'profile';
    } else if (req.originalUrl.includes('/profile')) {
      folder = 'profile';
    }
    
    console.log(`Upload destination: ${folder} for field: ${file.fieldname}`);
    const uploadPath = path.join(__dirname, '../uploads', folder);
    cb(null, uploadPath);
  },
  filename: function (req, file, cb) {
    // Generate unique filename with folder prefix
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    let folder = 'product';
    
    if (file.fieldname === 'profile_image') {
      folder = 'profile';
    } else if (req.originalUrl.includes('/sellers')) {
      folder = 'profile';
    } else if (req.originalUrl.includes('/customers')) {
      folder = 'profile';
    } else if (req.originalUrl.includes('/pets')) {
      folder = 'pet';
    }
    
    const filename = folder + '-' + uniqueSuffix + path.extname(file.originalname);
    console.log(`Generated filename: ${filename} for field: ${file.fieldname}`);
    cb(null, filename);
  }
});

// File filter for images only
const fileFilter = (req, file, cb) => {
  console.log(`File filter: ${file.fieldname}, mimetype: ${file.mimetype}`);
  if (file.mimetype.startsWith('image/')) {
    cb(null, true);
  } else {
    cb(new Error('Only image files are allowed!'), false);
  }
};

// Configure multer
const upload = multer({
  storage: storage,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB limit
  },
  fileFilter: fileFilter
});

module.exports = upload;