import axios from 'axios';
import {useEffect,useState} from 'react';
import {Header} from '../../components/Header';
import './HomePage.css';
import {ProductssGrid} from './ProductsGrid';

function HomePage({cart})
{
    const [products, setProducts] = useState([]);
    
    useEffect(() => {
        axios.get('/api/products')
        .then((response) => {
            setProducts(response.data);
        });
       
    }, []);


    return(
        <>
        <title>Ecommerce Project</title>
        <Header  cart={cart}/>

        <div className="home-page">
        <ProductssGrid products={products}/>
        </div>
        </>
    );
}
export {HomePage};