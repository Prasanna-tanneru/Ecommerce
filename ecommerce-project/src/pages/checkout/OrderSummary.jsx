import dayjs from "dayjs";
import { formatMoney } from "../../utils/money";
import { DeliverOptions } from "./DeliveryOptions";
import axios from "axios";
import {  useState } from "react";

export function OrderSummary({cart,deliveryOptions,loadCart})
{
    const [isUpdatingQuantity, setIsUpdatingQuantity] = useState(false);
    

   
   
   
    return(
          <div className="order-summary">
                {deliveryOptions.length > 0 && cart.map((cartItem) => {
                    const selectDeliveryOption = deliveryOptions.find((deliveryOption) => {
                        return deliveryOption.id === cartItem.deliveryOptionId;
                    });
                     const deleteCartItem=async()=>{
                            await axios.delete(`api/cart-items/${cartItem.productId}`);
                            await loadCart();
                        };
                        const updateQuantity=()=>
    {
        if (isUpdatingQuantity) {
      setIsUpdatingQuantity(false);
    } else {
      setIsUpdatingQuantity(true);
    }
    }
                        
                    return(
                        <div key={cartItem.product.id} className="cart-item-container">
                <div className="delivery-date">

                Delivery date: {dayjs(selectDeliveryOption?.estimatedDeliveryTimeMs).format('dddd, MMMM D')}
                </div>

                <div className="cart-item-details-grid">
                <img className="product-image"
                    src={cartItem.product.image} />

                <div className="cart-item-details">
                    <div className="product-name">
                    {cartItem.product.name}
                    </div>
                    <div className="product-price">
                    {formatMoney(cartItem.product.priceCents)}
                    </div>
                    <div className="product-quantity">
                    <span>
                Quantity: {isUpdatingQuantity
              ? <input type="text" className="quantity-textbox" />
              : <span className="quantity-label">{cartItem.quantity}</span>
            }
                    </span>
                    <span className="update-quantity-link link-primary"
                    onClick={updateQuantity}>
                        Update
                    </span>
                    <span className="delete-quantity-link link-primary"
                    onClick={deleteCartItem}>
                        Delete
                    </span>
                    </div>
                </div>
                <DeliverOptions cartItem={cartItem} deliveryOptions={deliveryOptions} loadCart={loadCart}/>

               
                </div>
                </div>

                    )
                })}
                </div>
               

    );
}