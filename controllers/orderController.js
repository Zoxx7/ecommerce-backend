const createOrder = async (req, res) => {
  res.send("Create order");
};

const getOrders = async (req, res) => {
  res.send("Get orders");
};

module.exports = {
  createOrder,
  getOrders,
};
