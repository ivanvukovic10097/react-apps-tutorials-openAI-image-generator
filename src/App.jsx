import { useState } from 'react'
import './App.css'
import {BrowserRouter, Link, Route, Router, Routes} from "react-router-dom";
import {logo} from './assets';
import {Home, CreatePost} from './pages';

function App() {
  return (
        <BrowserRouter>
            <header className="w-full flex justify-between items-center bg-black dark:bg-white
            sm:px-8 px-4 py-4 border-b border-gray-700">
                <Link to="/">
                    <img src={logo} alt="logo" className="w-full object-contain" />
                </Link>

                <Link to="/create-post" className="font-inter h-12 text-lg bg-[#6469ff] text-white font-xl py-2 px-4 rounded-full w-24 content-center" >Create</Link>
            </header>
            <main className="sm:p-8 px-4 py-8 w-full bg-[#f9fafe] min-h-[calc(100vh -73px)]">
                <Routes>
                    <Route path="/" element={<Home/>} />
                    <Route path="/create-post" element={<CreatePost/>} />
                </Routes>
            </main>
        </BrowserRouter>
  )
}

export default App
