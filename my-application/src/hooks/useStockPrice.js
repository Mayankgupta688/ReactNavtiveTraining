import axios from 'axios';
import { useState, useEffect } from 'react';
export function useStockPrice(url) {
    const [price, setPrice] = useState(0);
    const [count, setCount] = useState(0);

    useEffect(() => {
        setInterval(() => {
            axios.get(url).then(response => setPrice(response.data.data.pricecurrent));
            setCount(prevCount => prevCount + 1);
        }, 1000);
    }, [])

    return [price, count, 30];
}