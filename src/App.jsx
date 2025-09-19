import React from "react";
import Navbar from "./Sections/Navbar";
import Hero from "./Sections/Hero";
import About from "./Sections/About";
import Projects from "./Sections/Projects";
import Experiences from "./Sections/Experiences";
import Testimonial from "./Sections/Testimonial";
import Contacts from "./Sections/Contacts";
import Footer from "./Sections/Footer";
const App = () => {
    return <div className="container mx-auto max-w-7xl">
    <Navbar/>
    <Hero/>
    <About/>
    <Projects/>
    <Experiences/>
    <Testimonial/>
    <Contacts/>
    <Footer/>
    </div>
}

export default App;