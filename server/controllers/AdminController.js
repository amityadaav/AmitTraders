import Product from "../models/Product.js";
import Order from "../models/Order.js";
import User from "../models/User.js";

export const dashboard = async (req, res) => {
  try {
    const totalProducts = await Product.countDocuments();

    const totalOrders = await Order.countDocuments();

    const totalUsers = await User.countDocuments();

    const orders = await Order.find();

    const revenue = orders.reduce(
      (acc, item) => acc + item.totalPrice,
      0
    );

    const latestOrders = await Order.find()
      .populate("user", "name email")
      .sort("-createdAt")
      .limit(5);

    res.json({
      success: true,

      totalProducts,

      totalOrders,

      totalUsers,

      revenue,

      latestOrders,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};
