import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { productService } from '../services/product.services';
import LoadingSpinner from './LoadingSpinner';

const ProductDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                setLoading(true);
                const data = await productService.getProduct(id);
                setProduct(data.data);
                setError(null);
            } catch (err) {
                setError(err.message || 'Failed to fetch product');
            } finally {
                setLoading(false);
            }
        };
        fetchProduct();
    }, [id]);

    const handleDelete = async () => {
        if (window.confirm('Are you sure you want to delete this product?')) {
            try {
                await productService.deleteProduct(id);
                navigate('/products');
            } catch (err) {
                alert('Failed to delete product');
            }
        }
    };

    if (loading) return <LoadingSpinner />;
    if (error) return <div className="error">{error}</div>;
    if (!product) return <div>Product not found</div>;

    return (
        <div className="product-details">
            <Link to="/products" className="back-link">← Back to Products</Link>
            
            <div className="product-details-card">
                <div className="product-details-image">
                    <img 
                        src={product.image || 'https://picsum.photos/200/300'} 
                        alt={product.name || 'Product Image'}
                        onError={(e) => {
                            e.target.src = 'https://via.placeholder.com/400';
                        }}
                    />
                </div>
                
                <div className="product-details-content">
                    <h1>{product.name}</h1>
                    <p className="product-price">${product.price?.toFixed(2)}</p>
                    
                    {product.category && (
                        <p className="product-category">Category: {product.category}</p>
                    )}
                    
                    {product.stock !== undefined && (
                        <p className="product-stock">
                            Stock: {product.stock > 0 ? product.stock : 'Out of Stock'}
                        </p>
                    )}
                    
                    {product.description && (
                        <div className="product-description">
                            <h3>Description</h3>
                            <p>{product.description}</p>
                        </div>
                    )}
                    
                    <div className="product-details-actions">
                        <Link to={`/products/edit/${product._id}`} className="btn-edit">
                            Edit Product
                        </Link>
                        <button onClick={handleDelete} className="btn-delete">
                            Delete Product
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetails;