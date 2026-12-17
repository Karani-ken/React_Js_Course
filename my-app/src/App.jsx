import './Header.css'
import Footer from './component/Footer'
import Header from './component/Header'
import Hero from './component/Hero'
import { BrowserRouter, Routes, Route }
  from "react-router";
import About from './pages/About';
import Skills from './pages/Skills';
import ProductPage from './pages/Products';


function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path='/' element={<Hero />} />
        <Route path='/about' element={<About />} />
        <Route path='/skills' element={<Skills />} />
        <Route path='/products' element={<ProductPage />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  )
}

export default App
