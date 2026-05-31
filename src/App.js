import './App.css';
import NavBar from './components/Navbar';
import Home from './pages/Home';
import Gallery from './pages/Gallery';
import About from './pages/About';
import Contact from './pages/Contact';
import Posters from './pages/Posters';
import Footer from './components/Footer';
import './styles/Gallery.css';
import {BrowserRouter as Router, Routes, Route} from 'react-router-dom';






function App() {
  return (
    <div className="App">
      <Router>
        <NavBar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/posters" element={<Posters />} />
        </Routes>
        <Footer />
      </Router>
    </div>
  );
}






export default App;