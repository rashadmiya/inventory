import api from '../api/axios';

export const productService = {
    // Get all products
    getProducts: async () => {
        try {
            const response = await api.get('/products');
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },

    // Get single product
    getProduct: async (id) => {
        try {
            const response = await api.get(`/products/${id}`);
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },

    // Create product
    createProduct: async (productData) => {
        try {
            const response = await api.post('/products', productData);
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },

    // Update product
    updateProduct: async (id, productData) => {
        try {
            const response = await api.put(`/products/${id}`, productData);
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },

    // Delete product
    deleteProduct: async (id) => {
        try {
            const response = await api.delete(`/products/${id}`);
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    }
};

// import api from "../api/axios";

// export const getProducts = async () => {
//     const response = await api.get("/api/products");
//     return response.data;
// };

// export const getProduct = async (id) => {
//     const response = await api.get(`/api/products/${id}`);
//     return response.data;
// };

// export const createProduct = async (data) => {
//     const response = await api.post("/api/products", data);
//     return response.data;
// };

// export const updateProduct = async (id, data) => {
//     const response = await api.put(`/api/products/${id}`, data);
//     return response.data;
// };

// export const deleteProduct = async (id) => {
//     const response = await api.delete(`/api/products/${id}`);
//     return response.data;
// };