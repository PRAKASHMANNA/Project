import { BrowserRouter, Route, Routes } from 'react-router-dom';


import Home from './Components/Layout/Home';
import About from './Components/Layout/About';
import Contact from './Components/Layout/Contact';
import Navbar from './Components/Layout/Navbar';
import Login from './Components/User/Login';
import Registration from './Components/User/Registration';
import ProductList from './Components/Product/ProductList';
import ProductDetails from './Components/Product/ProductDetails';
import PageNotFound from './Components/Layout/PageNotFound';
import PersonalInfo from './Components/User/PersonalInfo';
import Order from './Components/User/Order';
import Profile from './Components/User/Profile';
import Footer from './Components/Layout/Footer';
import Cart from './Components/User/Cart';
import { CartProvider } from './Components/Context/CartContext';
function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/about' element={<About />} />
          <Route path='/contact' element={<Contact />} />
          <Route path='/productList' element={<ProductList />} />
          <Route path='/products/:id' element={<ProductDetails />} />
          <Route path='/userLogin' element={<Login />} />
          <Route path='/userRegistration' element={<Registration />} />
          <Route path='/personalInfo' element={<PersonalInfo />}>
            <Route path='order' element={<Order />} />
            <Route path='profile' element={<Profile />} />
          </Route>
           <Route path='/cart' element={<Cart />} /> 
          <Route path='*' element={<PageNotFound />} />
        </Routes>
        <Footer />
      </BrowserRouter>
   </CartProvider>
  );
}

export default App;
