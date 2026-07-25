// import { useEffect, useState } from "react";
// import { getHealth } from "./services/health.services";

// function App() {
//     const [message, setMessage] = useState("Loading...");

//     useEffect(() => {
//         const fetchHealth = async () => {
//             try {
//                 const data = await getHealth();
//                 setMessage(data.message);
//             } catch (error) {
//                 setMessage("Cannot connect to backend");
//                 console.error(error);
//             }
//         };

//         fetchHealth();
//     }, []);

//     return (
//         <div style={{ padding: "40px" }}>
//             <h1>MERN Deployment Example</h1>

//             <h2>{message}</h2>
//         </div>
//     );
// }

// export default App;

import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import ProductsPage from './pages/ProductsPage';
import ProductPage from './pages/ProductPage';
import ProductFormPage from './pages/ProductFormPage';


const App = () => {
    return (
        <Router>
            <div className="app">
                <nav className="navbar">
                    <div className="nav-container">
                        <Link to="/" className="nav-brand">Product Manager</Link>
                        <div className="nav-links">
                            <Link to="/">Home</Link>
                            <Link to="/products">Products</Link>
                            <Link to="/products/new">Add Product</Link>
                        </div>
                    </div>
                </nav>

                <main className="main-content">
                    <Routes>
                        <Route path="/" element={<ProductsPage />} />
                        <Route path="/products" element={<ProductsPage />} />
                        <Route path="/products/new" element={<ProductFormPage />} />
                        <Route path="/products/edit/:id" element={<ProductFormPage />} />
                        <Route path="/products/:id" element={<ProductPage />} />
                    </Routes>
                </main>
            </div>
        </Router>
    );
};

export default App;