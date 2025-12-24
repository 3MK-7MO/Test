import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import About from "./pages/About";
import Contact from "./pages/ContactUs";
import Home from "./pages/Home";
import { TestProvider } from "./context/TestContext";
import Details from "./components/Details";

function App() {
  return (
    <TestProvider>

      
      <BrowserRouter>
        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/About" element={<About />} />
          <Route path="/contact" element={<Contact />} />


          <Route path="/Details/:ID" element={<Details />} />

          
        </Routes>

        <Footer />
      </BrowserRouter>


    </TestProvider>
  );
}

export default App;
