import React, { useEffect, useState } from 'react';
import { useProducts } from '../hooks/useProducts';
import ProductCard from './ProductCard';
import LoadingSpinner from './LoadingSpinner';
import { Link } from 'react-router-dom';

const ProductList = () => {
    const { products, loading, error, fetchProducts, deleteProduct } = useProducts();
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        fetchProducts();
    }, []);

    const filteredProducts = products.filter(product =>
        product.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (loading) return <LoadingSpinner />;
    if (error) return <div className="error">{error}</div>;

    return (
        <div className="product-list-container">
            <div className="product-header">
                <h2>Products ({filteredProducts.length})</h2>
                <div className="search-bar">
                    <input
                        type="text"
                        placeholder="Search products..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                    <Link to="/products/new" className="btn-add">
                        + Add Product
                    </Link>
                </div>
            </div>

            {filteredProducts.length === 0 ? (
                <div className="empty-state">
                    <p>No products found</p>
                </div>
            ) : (
                <div className="products-grid">
                    {filteredProducts.map(product => (
                        <ProductCard 
                            key={product._id} 
                            product={product} 
                            onDelete={deleteProduct}
                        />
                    ))}
                </div>
            )}
        </div>
    );
};

export default ProductList;