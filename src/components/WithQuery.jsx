import { useQuery } from '@tanstack/react-query';
import React, { useState } from 'react';
import { fetchProduct, fetchProducts } from '../utils/api';

export default function WithQuery() {
    const [view, setView] = useState('list');
    const [selectedProductId, setSelectedProductId] = useState(null);

    // Products list query - automatically cached!
    const { data: products, isLoading: productsLoading, error: productsError } = useQuery({
        queryKey: ['products'],
        queryFn: () => fetchProducts('with'),
        staleTime: 5 * 60 * 1000, // Data stays fresh for 5 minutes
        gcTime: 10 * 60 * 1000, // Cache for 10 minutes
    });

    // Product detail query - only fetches when selectedProductId changes
    const { data: selectedProduct, isLoading: productLoading, error: productError } = useQuery({
        queryKey: ['product', selectedProductId],
        queryFn: () => fetchProduct(selectedProductId, 'with'),
        enabled: !!selectedProductId && view === 'detail',
        staleTime: 5 * 60 * 1000,
        gcTime: 10 * 60 * 1000,
    });

    const handleProductClick = (productId) => {
        setSelectedProductId(productId);
        setView('detail');
    };

    const handleBackToList = () => {
        setView('list');
        // Notice: We don't clear selectedProductId - it stays cached!
    };

    const isLoading = view === 'list' ? productsLoading : productLoading;
    const error = view === 'list' ? productsError : productError;

    if (isLoading) {
        return (
            <div className="loading-container">
                <div className="spinner"></div>
                <p>Loading... (Using cached data when available)</p>
            </div>
        );
    }

    if (error) {
        return <div className="error">Error: {error.message}</div>;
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
            {products?.map(product => (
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
