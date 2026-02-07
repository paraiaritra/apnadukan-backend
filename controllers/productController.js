// backend/controllers/productController.js
import Product from '../models/Product.js';

/**
 * Get all products
 * GET /api/products
 */
export const getProducts = async (req, res) => {
  try {
    const products = await Product.find({}).sort({ createdAt: -1 });
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch products' });
  }
};

/**
 * Get product by ID
 * GET /api/products/:id
 */
export const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (product) {
      res.json(product);
    } else {
      res.status(404).json({ message: 'Product not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

/**
 * Create product (Admin)
 * POST /api/products
 */
export const createProduct = async (req, res) => {
  try {
    const {
      name,
      price,
      description,
      image,
      category,
      stock,
      deliveryType,
      deliveryTime,
      originalPrice,
    } = req.body;

    const product = new Product({
      name,
      price,
      description,
      image,
      category,
      stock,
      deliveryType,
      deliveryTime,
      originalPrice: originalPrice || price + 100,
    });

    const createdProduct = await product.save();
    res.status(201).json(createdProduct);
  } catch (error) {
    res.status(400).json({ message: 'Invalid product data' });
  }
};
