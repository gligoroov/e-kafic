import React, { useState, useEffect } from 'react';
import api from '../services/api';
import AddOrderModal from './AddOrderModal';
import './OrderPanel.css';

function OrderPanel({ table, onClose, onIssueBill, refreshTables }) {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showAddModal, setShowAddModal] = useState(false);

    useEffect(() => {
        if (table) fetchTableOrders();
    }, [table.id, table.status]);

    const fetchTableOrders = async () => {
        setLoading(true);
        try {
            const response = await api.get(`/tables/${table.id}/active-orders`);
            setOrders(response.data);
        } catch (error) {
            console.error("Greška pri dobavljanju porudžbina:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleOrderAdded = () => {
        fetchTableOrders(); 
        refreshTables();   
    };

    const handleConfirm = async () => {
        const orderId = orders.length > 0 ? orders[0].order_id : null;

        if (!orderId) {
            alert("Nije pronađen ID porudžbine za potvrdu.");
            return;
        }

        try {
            await api.post(`/orders/${orderId}/confirm`);
            refreshTables(); 
            onClose();
        } catch (error) {
            console.error("Greška pri potvrdi:", error);
            alert("Sistem nije uspeo da potvrdi porudžbinu.");
        }
    };

    const handleBillAndClose = async () => {
        const orderId = orders[0]?.order_id;
        
        if (!orderId) {
            alert("Greška: Nije pronađena aktivna porudžbina.");
            return;
        }

        if (!window.confirm("Da li ste sigurni da želite da naplatite račun i oslobodite sto?")) {
            return;
        }

        try {
            await api.post(`/orders/${orderId}/pay`);
            
            onIssueBill(table.id, orderId);
            
            refreshTables();
            onClose(); 
        } catch (err) {
            console.error("Greška pri naplati:", err);
            alert("Greška prilikom zatvaranja računa!");
        }
    };

    const total = orders.reduce((sum, order) => sum + (Number(order.price) * Number(order.quantity)), 0);

    return (
        <div className="modal-overlay">
            <div className="modal-content">
                <div className="modal-header">
                    <h2>Sto br. {table.table_number}</h2>
                    <button className="close-btn" onClick={onClose}>&times;</button>
                </div>

                <div className="order-details">
                    <div className="status-info">
                        <p>Status: <span className={`status-badge ${table.status}`}>{table.status?.toUpperCase()}</span></p>
                        {table.waiter_called === 1 && <p className="calling-text">⚠️ Gost vas je pozvao!</p>}
                    </div>

                    <div className="order-items-list">
                        <h4>Aktivna porudžbina:</h4>
                        {loading ? <p>Učitavanje...</p> : (
                            orders.length > 0 ? (
                                <div className="bill-scroll-area">
                                    {orders.map((item, idx) => (
                                        <div key={idx} className="bill-item">
                                            <span>{item.quantity}x {item.name}</span>
                                            <span>{(item.price * item.quantity).toFixed(2)} RSD</span>
                                        </div>
                                    ))}
                                </div>
                            ) : <p className="empty-order">Nema aktivnih stavki.</p>
                        )}
                        <hr />
                        <div className="bill-total">
                            <strong>UKUPNO: {total.toFixed(2)} RSD</strong>
                        </div>
                    </div>

                    <div className="action-buttons">
                        <button className="btn-add-item" onClick={() => setShowAddModal(true)}>
                            ➕ Dodaj piće
                        </button>

                        {(table.waiter_called === 1 || table.status === 'calling') && orders.length > 0 && (
                            <button className="btn-confirm" onClick={handleConfirm}>
                                ✅ Potvrdi porudžbinu
                            </button>
                        )}

                        <button
                            className={`btn-bill ${orders.length === 0 ? 'disabled' : ''}`}
                            disabled={orders.length === 0}
                            onClick={handleBillAndClose}
                        >
                            🧾 Naplati i oslobodi sto
                        </button>
                    </div>
                </div>

                {showAddModal && (
                    <AddOrderModal
                        table={table}
                        onClose={() => setShowAddModal(false)}
                        onOrderAdded={handleOrderAdded} 
                    />
                )}
            </div>
        </div>
    );
}

export default OrderPanel;