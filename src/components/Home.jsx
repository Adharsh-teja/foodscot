import React from "react";
import './Home.css';
import { Link } from "react-router-dom";
import { FaFacebook, FaInstagram, FaWhatsapp, FaTwitter } from "react-icons/fa";

function Home() {
    return (
        <div className='container mx-auto'>
            <nav className="flex justify-between items-center py-4">
                <div>
                    <a href="#" className="logo-link">
                        <h1 className="text-2xl md:text-3xl">Deliv<span className="logo">X</span></h1>
                    </a>
                </div>

                <div className="nav-links space-x-4">
                    <a href="#" className="text-base md:text-lg">Home</a>
                    <a href="#about" className="text-base md:text-lg">About Us</a>
                    <a href="#footer" className="text-base md:text-lg">Contact</a>
                    <Link to={"/restaurants"} className="nav-btn bg-blue-500 text-white py-2 px-4 rounded">Order Now</Link>
                </div>
            </nav>

            <div className="hero w-full h-[80vh] flex flex-col md:flex-row items-center justify-between relative" id='hero'>
                <div className="hero-left text-center md:text-left">
                    <h1 className="text-3xl md:text-5xl font-bold">Find the best food <br /> spots nearby.</h1>
                    <p className="mt-4 text-lg">Feeling hungry? Get access to the best food places near you. <br /> Order Now!</p>
                    <Link to="/restaurants">
                        <button className='transition bg-blue-500 text-white mt-4 py-2 px-4 rounded shadow-lg font-semibold'>See Restaurants</button>
                    </Link>
                </div>

                <div className="hero-right mt-4 md:mt-0">
                    <iframe className="w-full h-full" src="https://lottie.host/embed/ccc8316e-61af-4f50-8a40-46c64409dd80/2EOcfMEG7v.json" title="Lottie Animation"></iframe>
                </div>
            </div>

            <div className="about w-full h-auto bg-zinc-300 flex flex-col md:flex-row items-center justify-center py-16" id='about'>
                <div className="about-left mb-8 md:mb-0">
                    <img src="./public/about.png" alt="About DelivX" className="max-w-full h-auto" />
                </div>

                <div className="about-right text-center md:text-left px-4">
                    <h1 className="text-3xl font-bold">What is Deliv<span className="logo">X</span>?</h1>
                    <p className="mt-4 text-lg">DelivX is an online restaurant listing web application where customers can track down all the food outlets present in their nearby locality. The businesses can list themselves to get wider exposure and gain customers.</p>
                    <a href="#footer">
                        <button className='transition bg-blue-500 text-white mt-4 py-2 px-4 rounded shadow-lg font-bold'>Contact Us</button>
                    </a>
                </div>
            </div>

            <div className="page3 w-full h-[80vh] flex flex-col items-center justify-center py-16" id="order">
                <h1 className='font-bold text-3xl md:text-5xl'>What are you waiting for?</h1>
                <p className="mt-2 text-lg">Satisfy the foodie inside you!</p>
                <Link to={"/restaurants"}>
                    <button className='bg-blue-500 text-white mt-4 py-2 px-4 rounded'>Order Now</button>
                </Link>
            </div>

            <div className="footer w-full bg-[#0000ff] flex flex-col items-center justify-center gap-10" id='footer'>
                <h1 className="text-10xl">Deliv<span className="logo text-black">X</span></h1>
                <div className="footer-links flex items-center justify-center gap-10 w-full text-white">
                    <a href="#" className="text-lg"><FaFacebook /></a>
                    <a href="#" className="text-lg"><FaInstagram /></a>
                    <Link to={"/"} className="text-lg"><FaTwitter /></Link>
                    <Link to={"/"} className="text-lg"><FaWhatsapp /></Link>
                </div>
                <p className='text-white underline mb-6'>Developed for Community Service Project</p>
            </div>
        </div>
    )
}

export default Home;