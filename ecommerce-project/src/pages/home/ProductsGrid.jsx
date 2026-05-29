import { Product } from './Product';



export function ProductssGrid({products,loadCart})
{
    return(
        <div className="products-grid">
        {products.map((product) => {
                
                    return( 
                    <Product key={product.id}product={product} loadCart={loadCart}/>

                    );
                })}
            
        </div>
        );
}
