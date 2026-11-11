import axios from "axios";
const url = "http://localhost:4000/api/v1/products";
export const createProduct = async (product) => {};
export const getProducts = async () => {
  try {
    const res = await axios.get(url);

    const data = res.data;

    return data;
  } catch (error) {
    console.error(error);
    return null;
  }
};
export const getProduct = async (id) => {};
export const updateProduct = async (id, product) => {};
export const deleteProduct = async (id) => {};