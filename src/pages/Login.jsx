import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import './Login.css';

function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
try {
            const response = await api.post('/login', { email, password });
            console.log("Odgovor sa servera:", response.data);

            const { access_token, user } = response.data;

            
            if (!user) {
                console.error("Korisnik nije pronađen u odgovoru!");
                return;
            }

            console.log("Uloga korisnika iz baze je:", user.role);

            localStorage.setItem('token', access_token);
            localStorage.setItem('user', JSON.stringify(user));

            if (user.role === 'gazda') {
                console.log("Idem na /admin");
                navigate('/admin');
            } else if (user.role === 'konobar') {
                console.log("Idem na /waiter");
                navigate('/waiter');
            } else {
                console.warn("Uloga nije ni gazda ni konobar, već:", user.role);
            }
        } catch (err) {
            setError('Pogrešan email ili lozinka.');
        }
    };
    return (
        <div className="login-container">
            <form className="login-form" onSubmit={handleSubmit}>
                <h2>E-Kafić Prijava</h2>
                {error && <p className="error-msg">{error}</p>}

                <div className="input-group">
                    <label>Email</label>
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                </div>

                <div className="input-group">
                    <label>Lozinka</label>
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                </div>

                <button type="submit" className="login-btn">Prijavi se</button>
                <button type="button" className="back-btn" onClick={() => navigate('/')}>Nazad</button>
            </form>
        </div>
    );
}

export default Login;