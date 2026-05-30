import dayjs from "dayjs";

import { DeliverOptions } from "./DeliveryOptions";

import { CartItemDetails } from "./CartItemDetails";

export function OrderSummary({cart,deliveryOptions,loadCart})
{
    
    

   
   
   
    return(
          <div className="order-summary">
                {deliveryOptions.length > 0 && cart.map((cartItem) => {
                    const selectDeliveryOption = deliveryOptions.find((deliveryOption) => {
                        return deliveryOption.id === cartItem.deliveryOptionId;
                    });
                    
                       
                        
                    return(
                        <div key={cartItem.product.id} className="cart-item-container">
                <div className="delivery-date">

                Delivery date: {dayjs(selectDeliveryOption?.estimatedDeliveryTimeMs).format('dddd, MMMM D')}
                </div>

                <div className="cart-item-details-grid">
                <CartItemDetails cartItem={cartItem} loadCart={loadCart}/>
                <DeliverOptions cartItem={cartItem} deliveryOptions={deliveryOptions} loadCart={loadCart}/>

               
                </div>
                </div>

                    )
                })}
                </div>
               

    );
}