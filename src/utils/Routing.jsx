import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from '../components/Home';
import Restaurants from '../components/Restaurants';
import Card from '../components/Card';
import Search from '../components/Search';

const Routing = () => {
    return (
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/restaurants" element={<Restaurants />} />
            <Route path="/card/:id" element={<Card />} />
            <Route path="/search" element={<Search />} />
        </Routes>
    )
}

export default Routing;