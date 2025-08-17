import React, { useRef, useEffect, useState } from "react";  
import { Link } from 'react-router-dom';
import './Restaurants.css'
import data from "../utils/data.json"
import { FaSearch } from "react-icons/fa";

function Restaurants() {
    const [input, setInput] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [showSuggestions, setShowSuggestions] = useState(false);
    const suggestionsRef = useRef(null);
    const inputRef = useRef(null);

    const categories = ["All", ...new Set(data.flatMap(item => item.category.split(',').map(cat => cat.trim())))];

    const filteredData = data.filter(item => {
        const matchesCategory = selectedCategory === "All" || item.category.split(',').map(cat => cat.trim()).includes(selectedCategory);
        const matchesSearch = input.toLowerCase() === '' || item.menu.some(menuItem => 
            menuItem.item.toLowerCase().includes(input.toLowerCase())
        );
        return matchesCategory && matchesSearch;
    });

    const suggestions = [];
    filteredData.forEach(item => {
        item.menu.forEach(menuItem => {
            if (menuItem.item.toLowerCase().includes(input.toLowerCase()) && !suggestions.includes(menuItem.item)) {
                suggestions.push(menuItem.item);
            }
        });
    });

    const noSuggestions = input && suggestions.length === 0;

    const highlightText = (text, query) => {
        const parts = text.split(new RegExp(`(${query})`, 'gi'));
        return parts.map((part, index) => 
            part.toLowerCase() === query.toLowerCase() ? (
                <span key={index} style={{ color: '#0000ff', fontWeight: 'bold' }}>{part}</span>
            ) : part
        );
    };

    const handleCategoryChange = (category) => {
        setSelectedCategory(category);
    };

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (suggestionsRef.current && !suggestionsRef.current.contains(event.target) && inputRef.current && !inputRef.current.contains(event.target)) {
                setShowSuggestions(false);
                setInput('');
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    const handleInputChange = (e) => {
        setInput(e.target.value);
        setShowSuggestions(e.target.value.length > 0);
    };

    return (
        <div className='w-full h-full px-6 py-10'>
            <nav>
                <Link to={"/"} className="w-fit text-center" ><h1 className="text-center w-full text-3xl">Deliv<span className="text-[#0000ff]">X</span></h1></Link>
                <div className="flex items-center gap-2 bg-zinc-100 py-1 px-2 rounded-md"><FaSearch className="text-[#0000ff]"/><input type="text" placeholder="What do you want to eat?" className="bg-transparent px-2 text-lg border-l-2 focus:outline-none" value={input} onChange={handleInputChange} onFocus={() => setShowSuggestions(true)} /></div>
                {input && (
                    <ul className="suggestions-list fixed left-[80%] top-20 py-4 px-2 rounded-md bg-zinc-100 text-lg font-semibold">
                        {noSuggestions ? (
                            <li className="suggestion-item">No such item</li>
                        ) : (
                            suggestions.map((suggestion, index) => (
                                <li key={index} className="suggestion-item">
                                    {highlightText(suggestion, input)}
                                </li>
                            ))
                        )}
                    </ul>
                )}
            </nav>
            <h1 className='title mt-10 font-bold text-5xl text-center'>Best Restaurants in <span className='text-[#0000ff]'>Gudlavalleru</span></h1>

            <div className="flex items-center gap-10 justify-center">
            {categories.map((category, index) => (
                    <button 
                        key={index} 
                        onClick={() => handleCategoryChange(category)} 
                        className={`font-semibold text-lg cursor-pointer hover:text-[#0000ff] transition ${selectedCategory === category ? 'text-[#0000ff]' : ''}`}
                    >
                        {category}
                    </button>
                ))}
            </div>       
                
                <div className=" flex flex-wrap items-start p-6 justify-center gap-10 h-[100vh] mt-10 w-full">
                    {filteredData.length > 0 ? (
                    filteredData.map((item, index) => (
                        <Link to={`/card/${index}`} key={index}>
                            <div className="card min-w-[40vw] h-[25vh] mx-auto rounded-md bg-zinc-200 p-4 flex flex-wrap items-center justify-center shadow-lg hover:scale-110 transition cursor-pointer">
                                <div className="left overflow-hidden w-[30%] h-full rounded-md ">
                                    <img src={item.photo} className="h-full object-contain rounded-md" />
                                </div>
                                <div className="right w-[60%] px-4 h-full flex flex-col justify-center">
                                    <h1 className='font-bold text-[1.7vw]'>{item.name}</h1>
                                    <h6 className='text-[1vw] font-semibold opacity-50'>{item.category}</h6>
                                    <p className='text-lg mt-2 font-semibold'>{item.address}</p>
                                    <p className='text-lg font-semibold'>{item.contact}</p>
                                </div>
                            </div>
                        </Link>
                    ))
                ) : (
                    <div className="text-center w-full">
                        <p className="text-lg font-semibold">No such item exists.</p>
                    </div>
                )}
                </div>     
        </div>
    )
}

export default Restaurants;