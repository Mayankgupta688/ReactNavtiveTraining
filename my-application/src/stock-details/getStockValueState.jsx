    import axios from "axios";
import { useState, useEffect, useRef } from "react";
export function GetStockValue() {
    var [stockPrice, setStockPrice] = useState("100");
    var [oldStockPrice, setOldStockPrice] = useState(0);
    var [count, setCount] = useState(0);

    useEffect(function() {
        setInterval(function() {
            axios.get("https://priceapi.moneycontrol.com/pricefeed/bse/equitycash/SBI").then(function(response) {
                
                // Because you are using [], which is ment to be only for first use, permanent snapshopt of Initial value;
                
                setStockPrice(function(previousValue) {
                    if(previousValue != response.data.data.pricecurrent) {
                        setOldStockPrice(previousValue)
                    }

                    return response.data.data.pricecurrent
                })
            });
        }, 2000);
    }, []);

    function updateCount() {
        setCount(function(prevCounter) {
            return prevCounter + 1;
        })
    }

    useEffect(function() {
        console.log("Price Updated...")
    }, [stockPrice, count]);


    useEffect(function() {
        console.log("Price Updated...")
    }, [stockPrice]);

    useEffect(function() {
        debugger;
        console.log("Price Updated...")
    }, [count]);

    return (
        <div>
            <h1>The Price for SBI Stock is: {stockPrice}</h1>
            <h2>Old Price was: {oldStockPrice}</h2>
            <h3>Counter Value is: {count}</h3>
            <input type="button" value="Increment Count" onClick={updateCount} />
        </div>
    )
}