import {HomePage} from './pages/home/HomePage'
import {Routes,Route } from 'react-router';
import { CheckoutPage } from './pages/checkout/CheckoutPage';
import { OrdersPage} from './pages/orders/OrdersPage';
import { Tracking } from './pages/TrackingPage';
import { useEffect, useState } from 'react';
import axios from 'axios';

import './App.css';

function App() {
  const [cart, setCart] = useState([]);
   useEffect(() => {
    axios.get('/api/cart-items?expand=product')

      .then((response) => {
        setCart(response.data);
      });
  }, []);
  return (
    <Routes>
      <Route path="/" element={<HomePage cart={cart} />} />
      <Route path="checkout" element={<CheckoutPage cart={cart} />} />
      <Route path="orders" element={<OrdersPage cart={cart} />} />
      <Route path="tracking" element={<Tracking />} />
    </Routes>
  )

 
}

export default App
