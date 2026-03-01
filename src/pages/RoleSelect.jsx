import React from 'react';
import { useNavigate } from 'react-router-dom';
import './RoleSelect.css';

function RoleSelect() {
    const navigate = useNavigate();
    const goToLogin = () => {
        navigate('/login');
    };

    return (
        <div className="role-container">
            <h1>Dobrodošli u e-Kafić</h1>
            <p>Izaberite vašu ulogu za pristup sistemu:</p>
            
            <div className="role-buttons">
                <button className="role-btn" onClick={goToLogin}>
                    👨‍🍳 Konobar / 🎩 Gazda
                </button>
            </div>

            <div className="guest-info">
                <p>Gosti pristupaju meniju isključivo putem <strong>QR koda</strong> na stolu.</p>
            </div>
        </div>
    );
}

export default RoleSelect;