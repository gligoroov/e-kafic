import React, { useState, useEffect } from 'react';
import api from '../services/api';
import './AdminDashboard.css';

function AdminDashboard() {
    const [activeTab, setActiveTab] = useState('zarada');
    const [waiters, setWaiters] = useState([]);
    const [requisitions, setRequisitions] = useState([]);
    const [products, setProducts] = useState([]);
    const [dailyEarnings, setDailyEarnings] = useState(0);
    const [loading, setLoading] = useState(false);
    const [earningsData, setEarningsData] = useState({ history: [] });
    const [tables, setTables] = useState([]);

    const [tableForm, setTableForm] = useState({ id: '', x: '', y: '' });
    const [deleteTableId, setDeleteTableId] = useState('');

    const [showProductModal, setShowProductModal] = useState(false);
    const [showWaiterModal, setShowWaiterModal] = useState(false);
    const [showEditModal, setShowEditModal] = useState(false);
    const [editingProduct, setEditingProduct] = useState(null);

    const [newProduct, setNewProduct] = useState({
        name: '', price: '', category: '', supplier_type: 'Metro', description: ''
    });
    const [newWaiter, setNewWaiter] = useState({
        name: '', email: '', password: '', role: 'konobar'
    });

const fetchData = async () => {
    setLoading(true);
    try {
        const [reqsRes, waitersRes, earningsRes, productsRes, tablesRes] = await Promise.all([
            api.get('/requisitions'),
            api.get('/admin/waiters'),
            api.get('/admin/earnings'),
            api.get('/products'),
            api.get('/admin/tables') 
        ]);

        setRequisitions(reqsRes.data);
        setWaiters(waitersRes.data);
        setDailyEarnings(earningsRes.data.total_earnings || 0);
        setEarningsData(earningsRes.data);
        
        setTables(tablesRes.data);

        const rawData = productsRes.data;
        const flatProducts = Array.isArray(rawData) ? rawData : Object.values(rawData).flat();
        setProducts(flatProducts);

    } catch (error) {
        console.error("Greška pri učitavanju podataka:", error);
    } finally {
        setLoading(false);
    }
};

    useEffect(() => {
        const token = localStorage.getItem('token');
        const user = JSON.parse(localStorage.getItem('user'));

        if (!token || !user || user.role !== 'gazda') {
            window.location.href = '/login';
            return;
        }
        fetchData();
    }, []);

    const handleLogout = async () => {
        try {
            await api.post('/logout');
        } catch (error) {
            console.error("Logout error:", error);
        } finally {
            localStorage.clear();
            window.location.href = '/login';
        }
    };

    // --- LOGIKA ZA KONOBARE ---
    const handleAddWaiter = async (e) => {
        e.preventDefault();
        try {
            const response = await api.post('/admin/waiters', newWaiter);
            setWaiters([...waiters, response.data.user]);
            setShowWaiterModal(false);
            setNewWaiter({ name: '', email: '', password: '', role: 'konobar' });
            alert("Konobar uspešno dodat!");
        } catch (error) {
            alert("Greška pri dodavanju konobara.");
        }
    };

    const deleteWaiter = async (id) => {
        if (window.confirm("Obriši nalog konobara?")) {
            try {
                await api.delete(`/admin/waiters/${id}`);
                setWaiters(waiters.filter(w => w.id !== id));
            } catch (error) { alert("Greška pri brisanju."); }
        }
    };

    // --- LOGIKA ZA PROIZVODE ---
    const handleAddProduct = async (e) => {
        e.preventDefault();
        try {
            await api.post('/admin/products', newProduct);
            setShowProductModal(false);
            setNewProduct({ name: '', price: '', category: '', supplier_type: 'Metro', description: '' });
            alert("Proizvod dodat!");
            fetchData();
        } catch (error) { alert("Greška pri dodavanju proizvoda."); }
    };

    const deleteProduct = async (id) => {
        if (window.confirm("Obriši artikal iz menija?")) {
            try {
                await api.delete(`/admin/products/${id}`);
                setProducts(products.filter(p => p.id !== id));
            } catch (error) { alert("Greška pri brisanju artikla."); }
        }
    };

    const openEditModal = (product) => {
        setEditingProduct({ ...product });
        setShowEditModal(true);
    };

    const handleUpdateProduct = async (e) => {
        e.preventDefault();
        try {
            await api.put(`/admin/products/${editingProduct.id}`, editingProduct);
            alert("Artikal uspešno ažuriran!");
            setShowEditModal(false);
            fetchData();
        } catch (error) {
            alert("Greška pri izmeni artikla.");
        }
    };

    // --- LOGIKA ZA TREBOVANJA ---
    const clearRequisitions = async () => {
        if (window.confirm("Da li ste sigurni da želite da obrišete sva trebovanja?")) {
            try {
                await api.delete('/requisitions/clear');
                setRequisitions([]);
                alert("Lista je očišćena!");
            } catch (error) {
                alert("Došlo je do greške.");
            }
        }
    };

    // --- LOGIKA ZA STOLOVE ---
    const handleAddTable = async () => {
        if (!tableForm.id || !tableForm.x || !tableForm.y) {
            return alert("Popuni sva polja za sto!");
        }

        try {

            const response = await api.post('/admin/tables', {
                id: parseInt(tableForm.id),
                x: parseFloat(tableForm.x),
                y: parseFloat(tableForm.y)
            });

            alert("Sto uspešno dodat!");
            setTableForm({ id: '', x: '', y: '' });

        } catch (error) {
            console.error("Server Error Details:", error.response?.data);
            const message = error.response?.data?.error || "Greška pri dodavanju stola.";
            alert("Greška: " + message);
        }
    };

    const handleDeleteTable = async () => {
        if (!deleteTableId) return alert("Unesi ID stola!");

        if (window.confirm(`Da li si siguran da želiš da obrišeš sto ${deleteTableId}?`)) {
            try {
                await api.delete(`/admin/tables/${deleteTableId}`);
                alert("Sto obrisan!");
                setDeleteTableId('');
            } catch (error) {
                alert("Greška: Sto nije pronađen.");
            }
        }
    };

    return (
        <div className="admin-container">
            <aside className="admin-sidebar">
                <h2>e-Gazda</h2>
                <nav className="admin-nav">
                    <div className={`nav-item ${activeTab === 'zarada' ? 'active' : ''}`} onClick={() => setActiveTab('zarada')}>💰 Zarada</div>
                    <div className={`nav-item ${activeTab === 'konobari' ? 'active' : ''}`} onClick={() => setActiveTab('konobari')}>👥 Konobari</div>
                    <div className={`nav-item ${activeTab === 'trebovanja' ? 'active' : ''}`} onClick={() => setActiveTab('trebovanja')}>📝 Trebovanja</div>
                    <div className={`nav-item ${activeTab === 'narudzbine' ? 'active' : ''}`} onClick={() => setActiveTab('narudzbine')}>🚛 Nabavka</div>
                    <div className={`nav-item ${activeTab === 'meni' ? 'active' : ''}`} onClick={() => setActiveTab('meni')}>🍴 Izmena menija</div>
                    <div className={`nav-item ${activeTab === 'manage_tables' ? 'active' : ''}`} onClick={() => setActiveTab('manage_tables')}>🪑 Stolovi</div>

                    <div className="nav-item logout" onClick={handleLogout} style={{ marginTop: 'auto', color: '#ff4444' }}>
                        🚪 Odjavi se
                    </div>
                </nav>
            </aside>

            <main className="admin-content">
                {loading && <div className="loader">Ažuriranje podataka...</div>}

                {activeTab === 'zarada' && (
                    <section className="stat-section">
                        <h1>Analitika Prodaje</h1>
                        <div className="stat-card">
                            <h3>Ukupna zarada danas:</h3>
                            <p className="price-tag">{dailyEarnings} RSD</p>
                        </div>

                        <div className="history-section" style={{ marginTop: '20px' }}>
                            <h3>Istorija pazara (poslednjih 7 dana)</h3>
                            <table className="admin-table">
                                <thead>
                                    <tr><th>Datum</th><th>Ukupno</th></tr>
                                </thead>
                                <tbody>
                                    {earningsData?.history?.map((day, index) => (
                                        <tr key={index}>
                                            <td>{new Date(day.date).toLocaleDateString('sr-RS')}</td>
                                            <td><strong>{parseFloat(day.total || 0).toFixed(2)} RSD</strong></td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </section>
                )}

                {activeTab === 'konobari' && (
                    <section>
                        <div className="header-flex">
                            <h1>Upravljanje Osobljem</h1>
                            <button className="btn-add" onClick={() => setShowWaiterModal(true)}>➕ Novi Konobar</button>
                        </div>
                        <table className="admin-table">
                            <thead>
                                <tr><th>Ime</th><th>Email</th><th>Akcija</th></tr>
                            </thead>
                            <tbody>
                                {waiters.map(w => (
                                    <tr key={w.id}>
                                        <td>{w.name}</td>
                                        <td>{w.email}</td>
                                        <td><button className="btn-delete" onClick={() => deleteWaiter(w.id)}>Obriši</button></td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </section>
                )}

                {activeTab === 'trebovanja' && (
                    <section>
                        <div className="header-flex">
                            <h1>Pristigla Trebovanja</h1>
                            {requisitions.length > 0 && (
                                <button className="btn-delete" onClick={clearRequisitions}>🗑️ Očisti listu</button>
                            )}
                        </div>
                        <div className="requisition-list">
                            {requisitions.length === 0 ? <p className="empty-msg">Nema novih trebovanja.</p> :
                                requisitions.map(req => (
                                    <div key={req.id} className="requisition-card">
                                        <p><strong>Poruka:</strong> {req.content}</p>
                                        <small>{new Date(req.created_at).toLocaleString('sr-RS')}</small>
                                    </div>
                                ))
                            }
                        </div>
                    </section>
                )}

                {activeTab === 'narudzbine' && (
                    <section>
                        <h1>Smart Procurement (Nabavka)</h1>
                        <div className="supplier-grid">
                            <div className="stat-card">
                                <h3>Pepsi Co.</h3>
                                <a href="tel:+381601234567" className="btn-procure btn-pepsi">📞 Pozovi Komercijalistu</a>
                            </div>
                            <div className="stat-card">
                                <h3>Metro Cash & Carry</h3>
                                <a href="https://www.metro.rs" target="_blank" rel="noreferrer" className="btn-procure btn-metro">🌐 Metro Online</a>
                            </div>
                            <div className="stat-card">
                                <h3>Heineken</h3>
                                <a href="tel:+38161000222" className="btn-procure btn-pepsi">📞 Pozovi Komercijalistu</a>
                            </div>
                            <div className="stat-card">
                                <h3>Delta DMD</h3>
                                <a href="tel:+38163444555" className="btn-procure btn-pepsi">📞 Pozovi Distribuciju</a>
                            </div>
                            <div className="stat-card">
                                <h3>Plantaže Vinarija</h3>
                                <a href="https://www.plantaze.com/kontakt/" target="_blank" rel="noreferrer" className="btn-procure btn-metro">🍷 Plantaže Vinarija</a>
                            </div>
                        </div>
                    </section>
                )}

                {activeTab === 'meni' && (
                    <section>
                        <div className="header-flex">
                            <h1>Digitalni Meni</h1>
                            <button className="btn-add" onClick={() => setShowProductModal(true)}>➕ Novi Artikal</button>
                        </div>
                        <table className="admin-table">
                            <thead>
                                <tr><th>Artikal</th><th>Cena</th><th>Opis</th><th>Akcija</th></tr>
                            </thead>
                            <tbody>
                                {products.map(p => (
                                    <tr key={p.id}>
                                        <td>{p.name}</td>
                                        <td>{p.price} RSD</td>
                                        <td style={{ fontSize: '0.9em', color: '#666' }}>
                                            <i>{p.description || '/'}</i>
                                        </td>
                                        <td>
                                            <button className="btn-edit-inline" onClick={() => openEditModal(p)}>Izmeni</button>
                                            <button className="btn-delete-inline" onClick={() => deleteProduct(p.id)}>Ukloni</button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </section>
                )}

                {activeTab === 'manage_tables' && (
                    <section>
                        <h1>Upravljanje Stolovima</h1>
                        <div className="tables-management-grid">
                            <div className="management-card">
                                <h3>➕ Dodaj novi sto</h3>
                                <div className="form-group">
                                    <input
                                        type="number"
                                        placeholder="Broj stola (ID)"
                                        className="admin-input"
                                        value={tableForm.id}
                                        onChange={(e) => setTableForm({ ...tableForm, id: e.target.value })}
                                    />
                                    <input
                                        type="number"
                                        placeholder="X pozicija (px)"
                                        className="admin-input"
                                        value={tableForm.x}
                                        onChange={(e) => setTableForm({ ...tableForm, x: e.target.value })}
                                    />
                                    <input
                                        type="number"
                                        placeholder="Y pozicija (px)"
                                        className="admin-input"
                                        value={tableForm.y}
                                        onChange={(e) => setTableForm({ ...tableForm, y: e.target.value })}
                                    />
                                    <button className="btn-save" onClick={handleAddTable}>Sačuvaj sto</button>
                                </div>
                            </div>

                            <div className="management-card delete-card">
                                <h3>🗑️ Obriši sto</h3>
                                <div className="form-group">
                                    <input
                                        type="number"
                                        placeholder="Unesi ID stola"
                                        className="admin-input"
                                        value={deleteTableId}
                                        onChange={(e) => setDeleteTableId(e.target.value)}
                                    />
                                    <button className="btn-delete-full" onClick={handleDeleteTable}>Trajno obriši</button>
                                </div>
                            </div>
                        </div>
                        <div className="info-box">
                            💡 <i>X i Y pozicije određuju gde će se sto videti na mapi konobara.</i>
                        </div>
                    </section>
                )}
            </main>

            {/* MODALI */}
            {showProductModal && (
                <div className="modal-overlay">
                    <div className="modal-content">
                        <h2>Dodaj novi proizvod</h2>
                        <form onSubmit={handleAddProduct}>
                            <input type="text" placeholder="Naziv" required onChange={e => setNewProduct({ ...newProduct, name: e.target.value })} />
                            <input type="number" placeholder="Cena" required onChange={e => setNewProduct({ ...newProduct, price: e.target.value })} />
                            <input
                                type="text"
                                placeholder="Opis (npr. 0.33l, 200ml...)"
                                onChange={e => setNewProduct({ ...newProduct, description: e.target.value })}
                            />
                            <select required value={newProduct.category} onChange={e => setNewProduct({ ...newProduct, category: e.target.value })}>
                                <option value="">Izaberi kategoriju</option>
                                <option value="Kafa">Kafa</option>
                                <option value="Čajevi">Čajevi</option>
                                <option value="Voda">Voda</option>
                                <option value="Sokovi">Sokovi</option>
                                <option value="Energetska pića">Energetska pića</option>
                                <option value="Pivo">Pivo</option>
                                <option value="Rakija">Rakija</option>
                                <option value="Viski">Viski</option>
                                <option value="Vodka">Vodka</option>
                                <option value="Likeri">Likeri</option>
                                <option value="Vina">Vina</option>
                            </select>
                            <select value={newProduct.supplier_type} onChange={e => setNewProduct({ ...newProduct, supplier_type: e.target.value })}>
                                <option value="Metro">Metro</option>
                                <option value="Pepsi">Pepsi</option>
                                <option value="Heineken">Heineken</option>
                                <option value="Delta DMD">Delta DMD</option>
                                <option value="Plantaže">Plantaže</option>
                            </select>
                            <div className="modal-actions">
                                <button type="submit" className="btn-add">Sačuvaj</button>
                                <button type="button" className="btn-cancel" onClick={() => setShowProductModal(false)}>Odustani</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {showEditModal && editingProduct && (
                <div className="modal-overlay">
                    <div className="modal-content">
                        <h2>Izmeni artikal: {editingProduct.name}</h2>
                        <form onSubmit={handleUpdateProduct}>
                            <label>Naziv artikla:</label>
                            <input type="text" value={editingProduct.name} required onChange={e => setEditingProduct({ ...editingProduct, name: e.target.value })} />

                            <label>Cena (RSD):</label>
                            <input type="number" value={editingProduct.price} required onChange={e => setEditingProduct({ ...editingProduct, price: e.target.value })} />

                            <label>Opis artikla:</label>
                            <input
                                type="text"
                                value={editingProduct.description || ''}
                                onChange={e => setEditingProduct({ ...editingProduct, description: e.target.value })}
                            />

                            <label>Kategorija:</label>
                            <select value={editingProduct.category} required onChange={e => setEditingProduct({ ...editingProduct, category: e.target.value })}>
                                <option value="Kafa">Kafa</option>
                                <option value="Čajevi">Čajevi</option>
                                <option value="Voda">Voda</option>
                                <option value="Sokovi">Sokovi</option>
                                <option value="Energetska pića">Energetska pića</option>
                                <option value="Pivo">Pivo</option>
                                <option value="Rakija">Rakija</option>
                                <option value="Viski">Viski</option>
                                <option value="Vodka">Vodka</option>
                                <option value="Likeri">Likeri</option>
                                <option value="Vina">Vina</option>
                            </select>

                            <div className="modal-actions">
                                <button type="submit" className="btn-add">Sačuvaj izmene</button>
                                <button type="button" className="btn-cancel" onClick={() => setShowEditModal(false)}>Odustani</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {showWaiterModal && (
                <div className="modal-overlay">
                    <div className="modal-content">
                        <h2>Dodaj novog konobara</h2>
                        <form onSubmit={handleAddWaiter}>
                            <input type="text" placeholder="Ime i prezime" required onChange={e => setNewWaiter({ ...newWaiter, name: e.target.value })} />
                            <input type="email" placeholder="Email adresa" required onChange={e => setNewWaiter({ ...newWaiter, email: e.target.value })} />
                            <input type="password" placeholder="Lozinka" required onChange={e => setNewWaiter({ ...newWaiter, password: e.target.value })} />
                            <div className="modal-actions">
                                <button type="submit" className="btn-add">Kreiraj nalog</button>
                                <button type="button" className="btn-cancel" onClick={() => setShowWaiterModal(false)}>Odustani</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}

export default AdminDashboard;