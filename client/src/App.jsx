import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import CreateLetter from './pages/CreateLetter';
import PreviewLetter from './pages/PreviewLetter';
import Success from './pages/Success';
import Admin from './pages/Admin';

// Wrapper for AnimatePresence
const AnimatedRoutes = () => {
    const location = useLocation();

    return (
        <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
                <Route path="/" element={<CreateLetter />} />
                <Route path="/preview" element={<PreviewLetter />} />
                <Route path="/success" element={<Success />} />
                <Route path="/admin" element={<Admin />} />
            </Routes>
        </AnimatePresence>
    );
};

function App() {
    return (
        <Router>
            <AnimatedRoutes />
        </Router>
    );
}

export default App;
