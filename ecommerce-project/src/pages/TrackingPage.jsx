import {Header} from '../components/Header';
import { useParams } from 'react-router';
import './TrackingPage.css';
import { useEffect, useState } from 'react';
import axios from 'axios';  
import dayjs from 'dayjs';
export function Tracking({cart})
{
  const {orderId,productId}=useParams();
  const [order,setOrder]=useState(null);
  useEffect(()=>
  {
    const fetchTrackingData=async()=>{
      const response=await axios.get(`/api/orders/${orderId}?expand=products`);
      setOrder(response.data);
    };
    fetchTrackingData();
  },[orderId]);
  if(!order)
  {
    return null;
  }
  const orderProduct=order.products.find((orderProduct)=>{
    return orderProduct.productId===productId;
  });
  const totalDeliveryTimeMs = orderProduct.estimatedDeliveryTimeMs - order.orderTimeMs;
  const timePassedMs = dayjs().valueOf() - order.orderTimeMs;

  let deliveryPercent = (timePassedMs / totalDeliveryTimeMs) * 100;
  if (deliveryPercent > 100) {
    deliveryPercent = 100;
  }
   const isPreparing = deliveryPercent < 33;
  const isShipped = deliveryPercent >= 33 && deliveryPercent < 100;
  const isDelivered = deliveryPercent === 100;


    return(
        <>
        <title>Track Package</title>
        <Header  cart={cart}/>

      let product=cart.productId; 
    <div class="tracking-page">
      <div class="order-tracking">
        <a class="back-to-orders-link link-primary" href="/orders">
          View all orders
        </a>

        <div class="delivery-date">
 {deliveryPercent >= 100 ? 'Delivered on' : 'Arriving on'}
            {dayjs(orderProduct.estimatedDeliveryTimeMs).format('dddd, MMMM D')}        </div>

        <div class="product-info">
          {orderProduct.product.name}
        </div>

        <div class="product-info">
          Quantity: {orderProduct.quantity}
        </div>

        <img class="product-image" src={orderProduct.product.image} />

        <div class="progress-labels-container">
          <div className={`progress-label ${isPreparing && 'current-status'}`}>
              Preparing
            </div>
           <div className={`progress-label ${isShipped && 'current-status'}`}>
            Shipped
          </div>
               <div className={`progress-label ${isDelivered && 'current-status'}`}>
            Delivered
          </div>
        </div>

        <div class="progress-bar-container">
          <div className="progress-bar" style={{
              width: `${deliveryPercent}%`
            }}></div>
        </div>
      </div>
    </div>
    </>
    );
}