import {HomePage} from './pages/HomePage'
import {Routes,Route } from 'react-router';
import { CheckoutPage } from './pages/CheckoutPage';
import { OrdersPage} from './pages/OrdersPage';
import { Tracking } from './pages/TrackingPage';
import './App.css';

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="checkout" element={<CheckoutPage />} />
      <Route path="orders" element={<OrdersPage />} />
      <Route path="tracking" element={<Tracking />} />
    </Routes>
  )

 
}

export default App
