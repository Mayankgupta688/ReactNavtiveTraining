import axios from "axios";
import { useState, useEffect } from "react";
export function GetStockValue() {
    var [stockPrice, setStockPrice] = useState(1129);

    useEffect(function() {
        console.log("Component is rendered once");
        setInterval(function() {
            axios.get("https://priceapi.moneycontrol.com/pricefeed/bse/equitycash/SBI").then(function(response) {
                setStockPrice(response.data.data.pricecurrent);
            });
        }, 2000);
    }, []);

    useEffect(function() {
        console.log("Component is rendered");
    });

    
    function refreshData() {
        axios.get("https://priceapi.moneycontrol.com/pricefeed/bse/equitycash/SBI").then(function(response) {
            setStockPrice(response.data.data.pricecurrent);
        });
    }
    

    return (
        <div>
            <h1>The Price for SBI Stock is: {stockPrice}</h1>
            <input type="button" value="Refresh Data" onClick={refreshData} />
        </div>
    )
}
