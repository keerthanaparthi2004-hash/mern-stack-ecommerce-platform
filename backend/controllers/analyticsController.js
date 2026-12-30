const User = require('../models/user');
const Product = require('../models/Product');
const Order = require('../models/order');

// Get analytics (Admin)
const getAnalytics = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalProducts = await Product.countDocuments();
    const totalOrders = await Order.countDocuments();

    const orders = await Order.find();
    const totalSales = orders.reduce((sum, order) => sum + order.totalAmount, 0);

    res.json({
      totalUsers,
      totalProducts,
      totalOrders,
      totalSales
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get recommended products for logged-in user
const getRecommendations = async (req, res) => {
  try {
    const myOrders = await Order.find({ user: req.user.id })
      .populate('products.product');

    const categories = [];
    const boughtProductIds = [];

    myOrders.forEach((order) => {
      order.products.forEach((item) => {
        if (item.product) {
          boughtProductIds.push(item.product._id.toString());
          if (item.product.category) {
            categories.push(item.product.category);
          }
        }
      });
    });

    let recommendations;

    if (categories.length > 0) {
      recommendations = await Product.find({
        category: { $in: categories },
        _id: { $nin: boughtProductIds }
      }).limit(8);
    }

    if (!recommendations || recommendations.length === 0) {
      recommendations = await Product.find().sort({ createdAt: -1 }).limit(8);
    }

    res.json(recommendations);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getAnalytics, getRecommendations };