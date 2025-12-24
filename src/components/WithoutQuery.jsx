import React, { useEffect, useState } from 'react';
import { fetchProduct, fetchProducts } from '../utils/api';

export default function WithoutQuery() {
    const [view, setView] = useState('list'); // 'list' or 'detail'
    const [products, setProducts] = useState([]);
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    // Fetch products list - refetches EVERY time component mounts or view changes
    useEffect(() => {
        if (view === 'list') {
            setLoading(true);
            setError(null);

            fetchProducts('without')
                .then(data => {
                    setProducts(data);
                    setLoading(false);
                })
                .catch(err => {
                    setError(err.message);
                    setLoading(false);
                });
        }
    }, [view]); // Refetches when view changes back to list

    const handleProductClick = (productId) => {
        setLoading(true);
        setError(null);

        fetchProduct(productId, 'without')
            .then(data => {
                setSelectedProduct(data);
                setView('detail');
                setLoading(false);
            })
            .catch(err => {
                setError(err.message);
                setLoading(false);
            });
    };

    const handleBackToList = () => {
        setView('list');
        setSelectedProduct(null);
    };

    if (loading) {
        return (
            <div className="loading-container">
                <div className="spinner"></div>
                <p>Loading... (Fetching from API)</p>
            </div>
        );
    }

    if (error) {
        return <div className="error">Error: {error}</div>;
    }

    if (view === 'detail' && selectedProduct) {
        return (
            <div className="product-detail">
                <button onClick={handleBackToList} className="back-button">
                    Back to Products
                </button>
                <img src={selectedProduct.thumbnail} alt={selectedProduct.title} />
                <h2>{selectedProduct.title}</h2>
                <p className="price">${selectedProduct.price}</p>
                <p className="description">{selectedProduct.description}</p>
                <div className="badge">Rating: {selectedProduct.rating}</div>
            </div>
        );
    }

    return (
        <div className="products-grid">
            {products.map(product => (
                <div
                    key={product.id}
                    className="product-card"
                    onClick={() => handleProductClick(product.id)}
                >
                    <img src={product.thumbnail} alt={product.title} />
                    <h3>{product.title}</h3>
                    <p className="price">${product.price}</p>
                </div>
            ))}
        </div>
    );
}
