import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useProducts } from '../hooks/useProducts';

const ProductForm = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { createProduct, updateProduct, getProduct, loading } = useProducts();
    
    const [formData, setFormData] = useState({
        name: '',
        price: '',
        description: '',
        category: '',
        stock: '',
        image: '',
    });

    const [error, setError] = useState('');
    const isEditing = Boolean(id);

    useEffect(() => {
        if (isEditing) {
            const loadProduct = async () => {
                try {
                    const product = await getProduct(id);
                    setFormData({
                        name: product.name || '',
                        price: product.price || '',
                        description: product.description || '',
                        category: product.category || '',
                        stock: product.stock || '',
                        image: product.image || '',
                    });
                } catch (err) {
                    setError('Failed to load product');
                }
            };
            loadProduct();
        }
    }, [id, isEditing]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: name === 'price' || name === 'stock' ? parseFloat(value) || 0 : value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        // Validate
        if (!formData.name || !formData.price) {
            setError('Name and price are required');
            return;
        }

        try {
            if (isEditing) {
                await updateProduct(id, formData);
            } else {
                await createProduct(formData);
            }
            navigate('/products');
        } catch (err) {
            setError(err.message || 'Failed to save product');
        }
    };

    return (
        <div className="product-form-container">
            <h2>{isEditing ? 'Edit Product' : 'Add New Product'}</h2>
            
            {error && <div className="alert alert-error">{error}</div>}

            <form onSubmit={handleSubmit} className="product-form">
                <div className="form-group">
                    <label htmlFor="name">Name *</label>
                    <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="price">Price *</label>
                    <input
                        type="number"
                        id="price"
                        name="price"
                        value={formData.price}
                        onChange={handleChange}
                        step="0.01"
                        min="0"
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="description">Description</label>
                    <textarea
                        id="description"
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        rows="4"
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="category">Category</label>
                    <input
                        type="text"
                        id="category"
                        name="category"
                        value={formData.category}
                        onChange={handleChange}
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="stock">Stock</label>
                    <input
                        type="number"
                        id="stock"
                        name="stock"
                        value={formData.stock}
                        onChange={handleChange}
                        min="0"
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="image">Image URL</label>
                    <input
                        type="url"
                        id="image"
                        name="image"
                        value={formData.image}
                        onChange={handleChange}
                        placeholder="https://example.com/image.jpg"
                    />
                </div>

                <div className="form-actions">
                    <button type="submit" disabled={loading}>
                        {loading ? 'Saving...' : (isEditing ? 'Update Product' : 'Add Product')}
                    </button>
                    <button type="button" onClick={() => navigate('/products')}>
                        Cancel
                    </button>
                </div>
            </form>
        </div>
    );
};

export default ProductForm;