//product structure

const createProduct = (data, id) => ({
  id: id,
  name: data.name,
  price: data.price,
  description: data.description || "",
  quantity: data.quantity || 1,
  createdAt: Date.now(),
});

const validateProduct = (data) => {
  if (!data.name || data.name.trim() === "") {
    return "name is required";
  }
  if (data.price === undefined || data.price === null) {
    return "price is required";
  }
  if (typeof data.price !== "number" || Number.isNaN(data.price)) {
    return "price must be a number";
  }
  return null;
};

module.exports = { createProduct, validateProduct };