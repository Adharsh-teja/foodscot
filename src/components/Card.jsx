import React, { useState } from "react";
import './Card.css'
import data from "../utils/data.json"
import { Swiper, SwiperSlide } from 'swiper/react';
import { Link, useNavigate } from "react-router-dom";
import { FaLocationDot } from "react-icons/fa6";
import { IoIosCall } from "react-icons/io";

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import { Pagination } from 'swiper/modules';
import { useParams } from "react-router-dom";

function Card() {
    const x = useParams();
    const { menu } = data[x.id];
    const { name } = data[x.id];
    const { address } = data[x.id];
    const { contact } = data[x.id];
    const { category } = data[x.id];
    const { location } = data[x.id];
    const { pictures } = data[x.id];
    const navigate = useNavigate();

    function handleBack() {
        navigate(-1);
    }

    function handleCopy(copyId) {
        navigator.clipboard.writeText(contact);

        setTimeout(() => {
            document.getElementById("alert").classList.remove("hidden");
            setTimeout(() => {
                document.getElementById("alert").classList.add("hidden");
            }, 800);
        })
    }
    
    return (
        <div className="card w-full h-full">
            <nav className="text-center w-full flex items-center justify-center">
                <Link to={"/"} className="w-full text-center" ><h1 className="text-center  w-fit text-3xl">Deliv<span className="text-[#0000ff]">X</span></h1></Link>
                <button onClick={handleBack} className="font-semibold w-fit whitespace-nowrap text-xl  hover:text-[#0000ff] transition">See Restaurants</button>
            </nav>

            <div className="details pt-20 w-full h-full px-10">
                {/* <Swiper slidesPerView={2} spaceBetween={30} pagination={{clickable: true,}} modules={[Pagination]} className="mySwiper h-[70vh]">
                    {pictures.map((item, index) => (
                        <SwiperSlide key={index} className="flex items-center justify-center rounded-md overflow-hidden"><img src={item.image} className="object-contain w-full h-full" alt="image"/></SwiperSlide>
                    ))}
                </Swiper> */}

                <div className="text-center">
                    <h1 className="title text-6xl py-4 mt-10 mb-4 leading-5">{name}</h1>

                    <p className="font-semibold text-xl flex items-center justify-center gap-2"> <FaLocationDot className="text-[#0000ff]"/>{address}</p>

                    <p className="font-semibold text-xl flex items-center pt-4 justify-center gap-2" id="contact">
                        <IoIosCall className="text-[#0000ff]"/>{contact}
                        <button onClick={() => handleCopy("#contact")} className="bg-[#0000ff] text-white font-bold rounded-md p-2 flex items-center text-center text-sm ml-2">copy</button>
                        <span id="alert" className="bg-zinc-600 text-center text-white font-semibold p-2 text-sm hidden w-fit rounded-md">copied to the clipboard</span>
                    </p>
                </div>

                <div className="flex items-center justify-center mt-6 gap-10 w-full">
                    <h1 className="py-1 px-2 rounded-lg bg-zinc-400 text-white font-semibold">{category}</h1>
                </div>

                <div className="menu w-[70%] mx-auto h-full mt-10 p-4 gap-4 flex-wrap">
                    {menu.map((item, index) => (
                        <div key={index} className="box hover:scale-105 transition flex items-center justify-center w-[80%] mx-auto h-[25vh] rounded-md overflow-hidden py-4 px-2">
                            <div className="left w-[60%] p-4 h-full flex flex-col items-start justify-center">
                                <h1 className="text-2xl font-semibold">{item.item}</h1>
                                <p className="font-semibold">₹ {item.price}</p>
                            </div>
                            <div className="right w-[40%] h-full flex items-center justify-center">
                                <img src={item.image} className="h-full rounded-md bg-zinc-400" alt="" />
                            </div>
                        </div>
                        
                    ))}
                </div>

                <div className="location w-full h-full flex items-center justify-center p-6">
                    <iframe src={location} width='1200' height='600'  loading='lazy'></iframe>
                </div>  
            </div>
        </div>
    );
}

export default Card;