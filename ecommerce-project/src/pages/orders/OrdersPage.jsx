import axios from 'axios';
import { useEffect, useState, Fragment } from 'react';
import {Header} from '../../components/Header';
import './OrdersPage.css';
import dayjs from 'dayjs';
import {formatMoney} from '../../utils/money';
function OrdersPage({cart,loadCart})
{
  const [orders, setOrders] = useState([]);
  useEffect(() => {
    axios.get('/api/orders?expand=products')
      .then((response) => {
        setOrders(response.data);
      });
  }, []);
  const addToCart=async()=>
  {
    await axios.post('/api/cart-items?expand=products');
    await loadCart();
  }

    return(
        <>
        <title>Orders</title>
        <Header cart={cart} />

    <div class="orders-page">
      <div class="page-title">Your Orders</div>

      <div class="orders-grid">
        {orders.map((order)=>{
          return(
            <>
               <div key={order.id} class="order-container">

          <div class="order-header">
            <div class="order-header-left-section">
              <div class="order-date">
                <div class="order-header-label">Order Placed:</div>
                <div>{dayjs(order.orderTimeMs).format('MMMM D, YYYY')}</div>
              </div>
              <div class="order-total">
                <div class="order-header-label">Total:</div>
                <div>{formatMoney(order.totalCostCents)}</div>
              </div>
            </div>

            <div class="order-header-right-section">
              <div class="order-header-label">Order ID:</div>
              <div>{order.id}</div>
            </div>
          </div>

          <div class="order-details-grid">
            {order.products.map((orderproduct) => {
              return(
                <Fragment key={orderproduct.product.id}>
                  <div class="product-image-container">
              <img src={orderproduct.product.image} />
            </div>

            <div class="product-details">
              <div class="product-name">
                {orderproduct.product.name}
              </div>
              <div class="product-delivery-date">
                Arriving on: {dayjs(orderproduct.estimatedDeliveryTimeMs).format('MMMM D, YYYY')}
              </div>
              <div class="product-quantity">
                Quantity: {orderproduct.quantity}
              </div>
              <button class="buy-again-button button-primary">
                <img class="buy-again-icon" src="images/icons/buy-again.png" />
                <span class="buy-again-message"
                onClick={addToCart}
                >
                  Add to Cart</span>
              </button>
            </div>

            <div class="product-actions">
              <a href="/tracking">
                <button class="track-package-button button-secondary">
                  Track package
                </button>
              </a>
            </div>
                </Fragment>
            
              );
            })}
            
          </div>
        </div>
            </>
          );
        })}
      
      </div>
    </div>
    </>
    );
}
export {OrdersPage}