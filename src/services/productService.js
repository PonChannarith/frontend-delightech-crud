const API_URL = "http://localhost:8080/api/v1/products";

export const productService = {
  // Get all products
  getAll: async () => {
    const res = await fetch(API_URL);
    return res.json();
  },

  // Get single product
  getById: async (id) => {
    const res = await fetch(`${API_URL}/${id}`);
    return res.json();
  },

  // Create product
  create: async (product) => {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(product),
    });
    return res.json();
  },

  // Update product
  update: async (id, product) => {
    const res = await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(product),
    });
    return res.json();
  },

  // Delete product
  remove: async (id) => {
    const res = await fetch(`${API_URL}/${id}`, {
      method: "DELETE",
    });
    return res.json();
  },
};
