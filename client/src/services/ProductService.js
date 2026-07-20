import axios from "axios";

const API_URL = "http://localhost:5000/api/products";

export const getProducts = async () => {
    const token = localStorage.getItem("token");

    const response = await axios.get(API_URL, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    return response.data;
};

export const createProduct = async (productData) => {
    const token = localStorage.getItem("token");

    const response = await axios.post(
        API_URL,
        productData,
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    return response.data;
};
export const updateProduct = async (id, productData) => {

    const token = localStorage.getItem("token");

    const response = await axios.put(
        `${API_URL}/${id}`,
        productData,
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    return response.data;
};
export const deleteProduct = async (id) => {

    const token = localStorage.getItem("token");

    const response = await axios.delete(
        `${API_URL}/${id}`,
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    return response.data;
};