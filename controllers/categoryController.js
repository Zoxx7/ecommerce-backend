const getAllCategories = async (req, res) => {
  res.send("Get all categories");
};

const createCategory = async (req, res) => {
  res.send("Create category");
};

module.exports = {
  getAllCategories,
  createCategory,
};
