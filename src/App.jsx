import './App.css';
import { Routes, Route } from 'react-router-dom';
import NavBar from './components/NavBar';
import Hero from './components/Hero';
import Foods from './components/Foods';
import Footer from './components/Footer';
import About from './pages/About';
import Contact from './pages/Contact';
import DrinksMenu  from './pages/DrinksMenu';


function App() {
  return (
    <div className="min-h-screen bg-black">
      <NavBar />
      <Routes>
        <Route path="/" element={<><Hero /><Foods /></>} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/DrinksMenu" element={< DrinksMenu/>} />
       </Routes>
      <Footer />
    </div>
  );
}

export default App;

