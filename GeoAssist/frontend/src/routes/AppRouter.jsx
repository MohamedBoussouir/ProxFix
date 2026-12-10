import { Routes, Route, Navigate } from 'react-router-dom';
import { useState } from 'react';
import HomePage from '../pages/HomePage';
import LoginPage from '../pages/LoginPage';
import api from '../services/api';

export default function AppRouter() {
    const [user, setuser] = useState('')

    async function login(email, password) {
        const data = await api.post('/auth/login', { email, password });

        const token = data.token || data.accessToken || data.data?.token;
        if (token) {
            localStorage.setItem('token', token);
        }

        return data;
    }



    return (
        <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<LoginPage user={user} onClick={async (e) => {
                e.preventDefault();
                let password = document.getElementById('password').value
                let email = document.getElementById('email').value
                let data = await login(email, password)
                console.log(data);
            }} />} />
            <Route path="/map" element={<div>MapView — قيد الإعداد</div>} />


            <Route path="/client/sites" element={<div>Client Sites — قيد الإعداد</div>} />

            <Route path="/client/interventions" element={<div>Client Interventions — قيد الإعداد</div>} />

            <Route path="/client/interventions/new" element={<div>New Intervention — قيد الإعداد</div>} />
            <Route path="/technicien/missions" element={<div>Technician Missions — قيد الإعداد</div>} />

            <Route path="/technicien/position" element={<div>Technician Position & Availability — قيد الإعداد</div>} />
            <Route path="/secteurs" element={<div>Secteurs — قيد الإعداد</div>} />

            <Route path="/statistiques" element={<div>Statistiques — قيد الإعداد</div>} />
            <Route path="*" element={<div>noo</div>} />
        </Routes>
    );
}