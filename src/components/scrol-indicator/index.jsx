import axios from "axios";
import { useEffect, useState } from "react";
import './styles.css';

export default function ScrollIndicator({ url, limit }) {

    const [scrollPosition, setScrollPosition] = useState(0);
    const [products, setProducts] = useState([]);

    async function fetchProducts() {
        const resp = await axios.get(url, {
            params: {
                limit
            }
        })
        if (resp && resp.data && resp.data.products) {
            setProducts(resp.data.products);
        }


    }

    function handleScroll() {
        const clientHeight = document.documentElement.clientHeight;
        const scrollTop = document.documentElement.scrollTop;
        const scrollHeight = document.documentElement.scrollHeight;
        const position = (scrollTop / (scrollHeight - clientHeight)) * 100;
        setScrollPosition(position);
    }
    useEffect(() => {
        fetchProducts();
    }, [url])


    useEffect(() => {
        window.addEventListener('scroll', handleScroll);
    })

    return (
        <div className="scroll-indicator-wrapper">
            <div className="scroll-indicator">
                <h1>Scroll Indicator</h1>
                <div className="scroll-indicator-parent">
                    <div className="scroll-indicator-child" style={{ width: `${scrollPosition}%` }}>{`${scrollPosition.toFixed(2)}%`}</div>
                </div>

            </div>

            <div className="products">{
                products && products.length ? products.map((product) => (
                    <div key={product.id}>
                        <h2>{product.title}</h2>
                        <p>{product.description}</p>
                    </div>
                )) : <p>No Products are avilable</p>
            }

            </div>
        </div>
    )

}