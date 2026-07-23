const Cart = require("../models/Cart");
const Product = require("../models/Product");

// Helper function to calculate total prices inside a cart automatically
const recalculateCart = async (cart) => {
  let total = 0;
  for (let item of cart.items) {
    const product = await Product.findById(item.product);
    if (product) {
      total += product.price * item.quantity;
    }
  }
  cart.totalPrice = total;
  return cart;
};

// @desc    Get cart contents
// @route   GET /api/v1/cart
exports.getCart = async (req, res) => {
  try {
    let cart = await Cart.findOne({ userId: "guest_user_123" }).populate(
      "items.product",
    );
    // If no cart exists for this user yet, create an empty one automatically
    if (!cart) {
      cart = await Cart.create({
        userId: "guest_user_123",
        items: [],
        totalPrice: 0,
      });
    }
    res.status(200).json({ success: true, data: cart });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// @desc    Add an item to the cart
// @route   POST /api/v1/cart
exports.addToCart = async (req, res) => {
  try {
    const { productId, quantity } = req.body;
    const product = await Product.findById(productId);
    if (!product)
      return res
        .status(404)
        .json({ success: false, message: "Product not found" });

    let cart = await Cart.findOne({ userId: "guest_user_123" });
    if (!cart) cart = new Cart({ userId: "guest_user_123", items: [] });

    // Check if the item is already in the cart
    const itemIndex = cart.items.findIndex(
      (item) => item.product.toString() === productId,
    );
    if (itemIndex > -1) {
      // If it exists, just increase the quantity
      cart.items[itemIndex].quantity += Number(quantity || 1);
    } else {
      // If it's new, push it to the items array
      cart.items.push({ product: productId, quantity: Number(quantity || 1) });
    }

    await recalculateCart(cart);
    await cart.save();
    res.status(200).json({ success: true, data: cart });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};

// @desc    Update item quantity inside cart
// @route   PATCH /api/v1/cart
exports.updateCartItem = async (req, res) => {
  try {
    const { productId, quantity } = req.body;
    let cart = await Cart.findOne({ userId: "guest_user_123" });
    if (!cart)
      return res
        .status(404)
        .json({ success: false, message: "Cart not found" });

    const itemIndex = cart.items.findIndex(
      (item) => item.product.toString() === productId,
    );
    if (itemIndex > -1) {
      if (quantity <= 0) {
        // Remove item entirely if quantity is 0 or less
        cart.items.splice(itemIndex, 1);
      } else {
        cart.items[itemIndex].quantity = quantity;
      }
      await recalculateCart(cart);
      await cart.save();
      return res.status(200).json({ success: true, data: cart });
    }
    res
      .status(404)
      .json({ success: false, message: "Product not found in cart" });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};

// @desc    Remove a single item from cart completely
// @route   DELETE /api/v1/cart/:productId
exports.removeFromCart = async (req, res) => {
  try {
    const { productId } = req.params;
    let cart = await Cart.findOne({ userId: "guest_user_123" });
    if (!cart)
      return res
        .status(404)
        .json({ success: false, message: "Cart not found" });

    cart.items = cart.items.filter(
      (item) => item.product.toString() !== productId,
    );
    await recalculateCart(cart);
    await cart.save();
    res.status(200).json({ success: true, data: cart });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};
