const getAllProducts = async (req, res) => {
  res.send("Get all products");
};

const createProduct = async (req, res) => {
  res.send("Create product");
};

module.exports = {
  getAllProducts,
  createProduct,
};
