import axios from 'axios';

const API_URL = 'http://localhost:5000/api/products';

export const fetchProducts = async () => {
    const response = await axios.get(API_URL);
    return response.data;
};

export const fetchProduct = async (id) => {
    const response = await axios.get(`${API_URL}/${id}`);
    return response.data;
};

export const createProduct = async (productData) => {
    const response = await axios.post(API_URL, productData);
    return response.data;
};

export const updateProduct = async (id, productData) => {
    const response = await axios.put(`${API_URL}/${id}`, productData);
    return response.data;
};

export const deleteProduct = async (id) => {
    const response = await axios.delete(`${API_URL}/${id}`);
    return response.data;
};

const ORDER_API_URL = 'http://localhost:5000/api/orders';

export const createOrder = async (orderData) => {
    const response = await axios.post(ORDER_API_URL, orderData);
    return response.data;
};

export const fetchOrders = async () => {
    const response = await axios.get(ORDER_API_URL);
    return response.data;
};

export const updateOrderStatus = async (id, statusData) => {
    const response = await axios.put(`${ORDER_API_URL}/${id}/status`, statusData);
    return response.data;
};
