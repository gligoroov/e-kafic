import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import api from '../services/api';
import './GuestMenu.css';

function GuestMenu() {
    const { tableId } = useParams();
    const [categories, setCategories] = useState(null);
    const [loading, setLoading] = useState(true);
    const [openCategories, setOpenCategories] = useState({});

    const [cart, setCart] = useState([]);
    const [showCart, setShowCart] = useState(false);

    useEffect(() => {
        api.get('/products')
            .then(response => {
                setCategories(response.data);
                setLoading(false);
            })
            .catch(err => {
                console.error("Greška pri učitavanju proizvoda:", err);
                setLoading(false);
            });
    }, []);

    const toggleCategory = (cat) => {
        setOpenCategories(prev => ({ ...prev, [cat]: !prev[cat] }));
    };

    const addToCart = (product) => {
        setCart(prevCart => {
            const existingItem = prevCart.find(item => item.id === product.id);
            if (existingItem) {
                return prevCart.map(item =>
                    item.id === product.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            }
            return [...prevCart, { ...product, quantity: 1 }];
        });
    };

    const removeFromCart = (productId) => {
        setCart(prevCart => {
            return prevCart
                .map(item => item.id === productId ? { ...item, quantity: item.quantity - 1 } : item)
                .filter(item => item.quantity > 0);
        });
    };

    const calculateTotal = () => {
        const total = cart.reduce((sum, item) => {
            const price = typeof item.price === 'string' ? parseFloat(item.price) : item.price;
            return sum + (price * item.quantity);
        }, 0);
        return total.toFixed(2);
    };

    const submitOrder = async () => {
        if (cart.length === 0) return;
        try {
            await api.post('/orders/guest', {
                table_id: tableId,
                items: cart.map(item => ({
                    product_id: item.id,
                    quantity: item.quantity
                }))
            });
            alert("Porudžbina je uspešno poslata!");
            setCart([]);
            setShowCart(false);
        } catch (error) {
            console.error("Greška pri slanju:", error);
            alert("Došlo je do greške. Pokušajte ponovo.");
        }
    };

    const handleCallWaiter = async () => {
        try {
            await api.post(`/tables/${tableId}/call`);
            alert("Konobar je obavešten!");
            setShowCart(false); 
        } catch (error) {
            alert("Greška pri pozivanju.");
        }
    };

    if (loading) return <div className="loader">Učitavanje menija...</div>;
    if (!categories) return <div className="error-msg">Meni trenutno nije dostupan.</div>;

    return (
        <div className="menu-container">
            <header className="menu-header">
                <h1 className="brand-name">E-Kafić</h1>
                <span className="table-badge">Sto br: {tableId}</span>
            </header>

            <div className="accordion-menu">
                {Object.keys(categories).map(categoryName => (
                    <div key={categoryName} className={`category-item ${openCategories[categoryName] ? 'active' : ''}`}>
                        <div className="category-header" onClick={() => toggleCategory(categoryName)}>
                            <h2>{categoryName}</h2>
                            <span className="arrow">{openCategories[categoryName] ? '▲' : '▼'}</span>
                        </div>
                        <div className="category-content">
                            {categories[categoryName].map(product => (
                                <div key={product.id} className="product-card">
                                    <div className="product-info">
                                        <h3>{product.name}</h3>
                                        <p>{product.description}</p>
                                        <span className="product-price">{product.price} RSD</span>
                                    </div>
                                    <button className="add-btn" onClick={() => addToCart(product)}>+</button>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>

            {cart.length > 0 && !showCart && (
                <button className="view-cart-btn" onClick={() => setShowCart(true)}>
                    🛒 Korpa ({cart.reduce((sum, item) => sum + item.quantity, 0)})
                </button>
            )}

            {showCart && (
                <div className="cart-overlay">
                    <div className="cart-panel">
                        <button className="close-cart" onClick={() => setShowCart(false)}>×</button>
                        <h2>Vaša Porudžbina</h2>

                        <div className="cart-items">
                            {cart.map((item) => (
                                <div key={item.id} className="cart-item">
                                    <div className="item-main">
                                        <span className="item-qty">{item.quantity}x</span>
                                        <span className="item-name">{item.name}</span>
                                    </div>

                                    <div className="item-controls">
                                        <button onClick={() => removeFromCart(item.id)} className="qty-btn">-</button>
                                        <button onClick={() => addToCart(item)} className="qty-btn">+</button>
                                        <span className="item-subtotal">
                                            {(item.price * item.quantity).toFixed(2)} RSD
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="cart-total">
                            <strong>Ukupno:</strong>
                            <span className="total-amount">{calculateTotal()} RSD</span>
                        </div>

                        <button className="submit-order-btn" onClick={submitOrder}>
                            PORUČI ODMAH
                        </button>
                    </div>
                </div>
            )}
            <button className="call-waiter-btn" onClick={handleCallWaiter}>
                🔔 Pozovi konobara
            </button>
        </div>
    );
}

export default GuestMenu;