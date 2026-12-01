import axios from "axios";
import { useState, useEffect, useRef } from "react";
export function GetStockValue() {
    var [stockPrice, setStockPrice] = useState("100");
    var [oldStockPrice, setOldStockPrice] = useState(0);
    var [count, setCount] = useState(0);

    useEffect(function() {
        // stockPrice = 100
        // oldStockPrice = 0
        console.log("hello World...")
        setInterval(function() {
            console.log("hello All...")
            updateStockPrice();
        }, 2000);
    }, []);

    function updateStockPrice() {
        axios.get("https://priceapi.moneycontrol.com/pricefeed/bse/equitycash/SBI").then(function(response) {
                
            // Because you are using [], which is ment to be only for first use, permanent snapshopt of Initial value;
            
            // setStockPrice(response.data.data.pricecurrent);
            
            setStockPrice(function(previousValue) {
                //1000 - stockPrice
                if(previousValue != response.data.data.pricecurrent) { // 1100
                    setOldStockPrice(previousValue)
                }

                return response.data.data.pricecurrent // 1100
            })
        });
    }

    function updateCount() {
        setCount(function(prevCounter) {
            return prevCounter + 1;
        })
    }

    useEffect(function() {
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