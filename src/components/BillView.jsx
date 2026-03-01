import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import './BillView.css';

function BillView() {
    const { tableId, orderId } = useParams();
    const [billData, setBillData] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const loadData = async () => {
            try {
                const response = await api.get(`/tables/${tableId}/active-orders`);
                setBillData(response.data);
                
                await api.post(`/orders/${orderId}/pay`);
                
                setLoading(false);
            } catch (error) {
                console.error("Greška:", error);
                setLoading(false);
            }
        };
        loadData();
    }, [tableId, orderId]);

    const handleFinish = async () => {
        try {
            await api.delete(`/tables/${tableId}/clear`);
            navigate('/waiter');
        } catch (error) {
            alert("Greška pri čišćenju stola.");
        }
    };

    if (loading) return <div className="bill-container">Generisanje računa...</div>;

    const total = billData.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    return (
        <div className="bill-container">
            <div className="bill-paper">
                <h3>*** E-KAFIĆ RAČUN ***</h3>
                <p>Sestre Janjić 6, 34000 Kragujevac</p>
                <div className="bill-info">
                    <span>Sto br: {tableId}</span><br/>
                    <span>Datum: {new Date().toLocaleString('sr-RS')}</span>
                </div>
                <hr className="bill-divider" />
                
                <div className="bill-items">
                    {billData.map((item, index) => (
                        <div key={index} className="bill-row">
                            <span>{item.name} x{item.quantity}</span>
                            <span>{(item.price * item.quantity).toFixed(2)} RSD</span>
                        </div>
                    ))}
                </div>
                
                <hr className="bill-divider" />
                <div className="bill-total-row">
                    <strong>UKUPNO:</strong>
                    <strong>{total.toFixed(2)} RSD</strong>
                </div>
                
                <p className="bill-footer">Hvala na poseti!</p>
                <div className="qr-placeholder">[QR KOD]</div>
                
                <button className="btn-finalize" onClick={handleFinish}>
                    Završi i nazad na mapu
                </button>
            </div>
        </div>
    );
}

export default BillView;