import axios from "axios";
import { useState, useEffect } from "react";
export function GetStockValue() {
    var [stockPrice, setStockPrice] = useState(1129);

    function refreshData() {
        debugger;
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