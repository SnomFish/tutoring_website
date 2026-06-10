import { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route } from "react-router-dom";

import './App.css'
import AuthenticatedRoute from './components/AuthenticatedRoute';

function App() {
  // Apply theme and accessibility settings from localStorage on every page load
  useEffect(() => {
    const html = document.documentElement;
    const body = document.body;
    const darkMode = localStorage.getItem("darkMode") === "true";
    const invertMode = localStorage.getItem("invertMode") === "true";
    const boldText = localStorage.getItem("boldText") === "true";
    const fontSize = localStorage.getItem("fontSize") || "default";

    html.classList.toggle("dark-mode", darkMode);
    body.classList.toggle("dark-mode", darkMode);

    html.classList.toggle("invert-mode", invertMode);
    body.classList.toggle("invert-mode", invertMode);

    html.classList.toggle("bold-text", boldText);
    body.classList.toggle("bold-text", boldText);

    html.classList.remove("font-default", "font-large", "font-xlarge");
    body.classList.remove("font-default", "font-large", "font-xlarge");

    if (fontSize === "large") {
      html.classList.add("font-large");
      body.classList.add("font-large");
    } else if (fontSize === "xlarge") {
      html.classList.add("font-xlarge");
      body.classList.add("font-xlarge");
    } else {
      html.classList.add("font-default");
      body.classList.add("font-default");
    }
  }, []);

  return(
    <>
    <BrowserRouter>
    <JourneyProvider>
    <PanicButton />
      <Navbar />
      <Routes>

        <Route path="/" element={<Home />} />
        <Route path="/map" element={<Map />} />
        <Route path="/profile" element={
          <AuthenticatedRoute>
            <Profile />
          </AuthenticatedRoute>} />
        <Route path="/groups" element={<Group />} />
        <Route path="/friends" element={<Friends />} />
        <Route path="/learn-more" element={<LearnMore />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/search" element={<Search />} />

      </Routes>
      </JourneyProvider>
    </BrowserRouter>
    </>
  );
}

export default App;
