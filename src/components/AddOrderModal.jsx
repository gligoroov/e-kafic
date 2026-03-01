import React, { useState, useEffect } from 'react';
import api from '../services/api';
import './AddOrderModal.css';

function AddOrderModal({ table, onClose, onOrderAdded }) {
    const [categories, setCategories] = useState({});
    const [loading, setLoading] = useState(true);
    const [cart, setCart] = useState([]);

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        try {
            const response = await api.get('/products');
            setCategories(response.data);
            setLoading(false);
        } catch (error) {
            console.error("Greška pri učitavanju proizvoda");
        }
    };

    const addToCart = (product) => {
        const existing = cart.find(item => item.product_id === product.id);
        if (existing) {
            setCart(cart.map(item =>
                item.product_id === product.id ? { ...item, quantity: item.quantity + 1 } : item
            ));
        } else {
            setCart([...cart, {
                product_id: product.id,
                name: product.name,
                price: product.price,
                quantity: 1
            }]);
        }
    };

    const removeFromCart = (productId) => {
        const existing = cart.find(item => item.product_id === productId);
        if (existing.quantity > 1) {
            setCart(cart.map(item =>
                item.product_id === productId ? { ...item, quantity: item.quantity - 1 } : item
            ));
        } else {
            setCart(cart.filter(item => item.product_id !== productId));
        }
    };

    const handleSumbitOrder = async () => {
        if (cart.length === 0) return;
        try {
            await api.post('/orders/guest', {
                table_id: table.id,
                items: cart
            });

            onOrderAdded(); 
            onClose();
        } catch (error) {
            alert("Greška pri slanju porudžbine");
        }
    };

    return (
        <div className="add-order-overlay">
            <div className="add-order-content">
                <div className="modal-header">
                    <h3>Dodaj piće - Sto {table.table_number}</h3>
                </div>

                <div className="products-grid">
                    {loading ? <p>Učitavanje proizvoda...</p> :
                        Object.keys(categories).map(cat => (
                            <div key={cat} className="category-section">
                                <h4>{cat}</h4>
                                <div className="products-list">
                                    {categories[cat].map(p => (
                                        <button
                                            key={p.id}
                                            className="product-btn"
                                            onClick={() => addToCart(p)}
                                        >
                                            <span className="product-name">{p.name}</span>
                                            <span className="product-price">{p.price} RSD</span>
                                        </button>
                                    ))}
                                </div>
                            </div>
                        ))
                    }
                </div>

                <div className="mini-cart">
                    <h4>Odabrano za slanje:</h4>
                    <div className="cart-summary">
                        {cart.length > 0 ? (
                            cart.map(item => (
                                <div key={item.product_id} className="cart-item-row" onClick={() => removeFromCart(item.product_id)}>
                                    <span>{item.quantity}x {item.name}</span>
                                    <span>{(item.price * item.quantity).toFixed(2)} RSD <small>(klik za -1)</small></span>
                                </div>
                            ))
                        ) : <p style={{ color: '#999' }}>Korpa je prazna</p>}
                    </div>

                    <div className="add-order-actions">
                        <button
                            className="btn-confirm-add"
                            onClick={handleSumbitOrder}
                            disabled={cart.length === 0}
                        >
                            Ubaci na račun
                        </button>
                        <button className="btn-cancel" onClick={onClose}>
                            Odustani
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default AddOrderModal;