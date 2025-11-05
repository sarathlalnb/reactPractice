import { Route, Routes } from "react-router-dom";
import "./App.css";
import Home from "./Home";
import Contact from "./Contact";
import About from "./About";
import Blog from "./Blog";
import Testimony from "./Testimony";
import Header from "./Header";

function App() {
  return (
    <>
    <Header/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/about" element={<About />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/testimony" element={<Testimony />} />
      </Routes>
    </>
  );
}

export default App;
