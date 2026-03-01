import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import OrderPanel from '../components/OrderPanel';
import './WaiterDashboard.css';

function WaiterDashboard() {
    const [tables, setTables] = useState([]);
    const [selectedTable, setSelectedTable] = useState(null);
    const [loading, setLoading] = useState(true);
    const [requisitionText, setRequisitionText] = useState("");
    
    const navigate = useNavigate();

    useEffect(() => {
        const user = JSON.parse(localStorage.getItem('user'));
        if (!user || (user.role !== 'konobar' && user.role !== 'gazda')) {
            window.location.href = '/login';
            return;
        }

        fetchTables();
        const interval = setInterval(fetchTables, 3000); 
        return () => clearInterval(interval);
    }, []);

    const fetchTables = async () => {
        try {
            const response = await api.get('/tables');
            setTables(response.data);
            setLoading(false);
            
            if (selectedTable) {
                const updatedTable = response.data.find(t => t.id === selectedTable.id);
                setSelectedTable(updatedTable);
            }
        } catch (error) {
            console.error("Greska pri ucitavanju stolova:", error);
        }
    };

    const handleSendRequisition = async () => {
        if (!requisitionText.trim()) {
            alert("Molimo unesite šta je potrebno (npr. Mleko, Kafa...)");
            return;
        }

        try {
            await api.post('/requisitions', { content: requisitionText });
            alert("Trebovanje uspešno poslato gazdi!");
            setRequisitionText(""); 
        } catch (error) {
            console.error("Greška pri slanju trebovanja:", error);
            alert("Greška pri slanju. Proverite konekciju.");
        }
    };

    const handleIssueBill = (tableId, orderId) => {
        navigate(`/bill/${tableId}/${orderId}`);
    };

    const handleLogout = () => {
        localStorage.clear();
        window.location.href = '/login';
    };

    if (loading) return <div className="loader">Učitavanje mape stolova...</div>;

    return (
        <div className="dashboard-container">
            <div className="header-flex">
                <h2>e-Konobar Dashboard</h2>
                <button className="btn-logout" onClick={handleLogout}>Odjavi se 🚪</button>
            </div>
            <div className="requisition-box">
                <h3>📝 Trebovanje robe</h3>
                <div className="requisition-input-group">
                    <textarea 
                        placeholder="Upiši šta fali (npr: fali 5L mleka, 2kg kafe...)"
                        value={requisitionText}
                        onChange={(e) => setRequisitionText(e.target.value)}
                    />
                    <button className="btn-send-req" onClick={handleSendRequisition}>Pošalji Gazdi</button>
                </div>
            </div>

            <div className="legend">
                <div className="legend-item"><span className="dot" style={{ backgroundColor: '#9e9e9e' }}></span> Slobodno</div>
                <div className="legend-item"><span className="dot" style={{ backgroundColor: '#007bff' }}></span> Zauzeto</div>
                <div className="legend-item"><span className="dot" style={{ backgroundColor: '#ffc107' }}></span> Gost zove / Poručeno</div>
            </div>

            <div className="map-area">
                {tables.map(table => (
                    <div
                        key={table.id}
                        className={`table-node status-${table.status} ${table.status === 'calling' ? 'pulse-animation' : ''}`}
                        style={{ left: `${table.x_pos}px`, top: `${table.y_pos}px` }}
                        onClick={() => setSelectedTable(table)}
                    >
                        Sto {table.table_number}
                        {table.status === 'calling' && <span className="notif-badge">!</span>}
                    </div>
                ))}
            </div>

            {selectedTable && (
                <OrderPanel
                    table={selectedTable}
                    onClose={() => setSelectedTable(null)}
                    onIssueBill={handleIssueBill}
                    refreshTables={fetchTables}
                />
            )}
        </div>
    );
}

export default WaiterDashboard;