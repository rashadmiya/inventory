import React from 'react';
import { Link } from 'react-router-dom';

const ProductCard = ({ product, onDelete }) => {
    const handleDelete = async () => {
        if (window.confirm(`Are you sure you want to delete "${product.name}"?`)) {
            await onDelete(product._id);
        }
    };

    return (
        <div className="product-card">
            <div className="product-image">
                {/* If you have images */}
                <img 
                    src={product.image || 'https://picsum.photos/200/300'} 
                    alt={product.name || 'Product Image'}
                    onError={(e) => {
                        e.target.src = 'https://via.placeholder.com/200';
                    }}
                />
            </div>
            <div className="product-content">
                <h3>{product.name}</h3>
                <p className="price">${product.price?.toFixed(2)}</p>
                {product.description && (
                    <p className="description">{product.description.substring(0, 100)}...</p>
                )}
                <div className="product-actions">
                    <Link to={`/products/${product._id}`} className="btn-view">
                        View Details
                    </Link>
                    <Link to={`/products/edit/${product._id}`} className="btn-edit">
                        Edit
                    </Link>
                    <button onClick={handleDelete} className="btn-delete">
                        Delete
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;