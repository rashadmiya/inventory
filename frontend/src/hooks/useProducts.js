import { useState, useEffect, useCallback } from 'react';
import { productService } from '../services/product.services';

export const useProducts = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    // Fetch all products
    const fetchProducts = useCallback(async () => {
        try {
            setLoading(true);
            setError(null);
            const response = await productService.getProducts();
            setProducts(response.data);
            return response;
        } catch (err) {
            setError(err.message || 'Failed to fetch products');
            throw err;
        } finally {
            setLoading(false);
        }
    }, []);

    // Get single product
    const getProduct = useCallback(async (id) => {
        try {
            setLoading(true);
            setError(null);
            const response = await productService.getProduct(id);
            return response.data;
        } catch (err) {
            setError(err.message || 'Failed to fetch product');
            throw err;
        } finally {
            setLoading(false);
        }
    }, []);

    // Create product
    const createProduct = useCallback(async (productData) => {
        try {
            setLoading(true);
            setError(null);
            const response = await productService.createProduct(productData);
            setProducts(prev => [response.data, ...prev]);
            return response;
        } catch (err) {
            setError(err.message || 'Failed to create product');
            throw err;
        } finally {
            setLoading(false);
        }
    }, []);

    // Update product
    const updateProduct = useCallback(async (id, productData) => {
        try {
            setLoading(true);
            setError(null);
            const response = await productService.updateProduct(id, productData);
            setProducts(prev => 
                prev.map(product => 
                    product._id === id ? response.data : product
                )
            );
            return response;
        } catch (err) {
            setError(err.message || 'Failed to update product');
            throw err;
        } finally {
            setLoading(false);
        }
    }, []);

    // Delete product
    const deleteProduct = useCallback(async (id) => {
        try {
            setLoading(true);
            setError(null);
            await productService.deleteProduct(id);
            setProducts(prev => prev.filter(product => product._id !== id));
            return { success: true };
        } catch (err) {
            setError(err.message || 'Failed to delete product');
            throw err;
        } finally {
            setLoading(false);
        }
    }, []);

    return {
        products,
        loading,
        error,
        fetchProducts,
        getProduct,
        createProduct,
        updateProduct,
        deleteProduct,
    };
};