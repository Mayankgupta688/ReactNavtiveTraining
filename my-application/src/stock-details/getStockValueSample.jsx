import axios from "axios";
import { useState, useEffect, useRef } from "react";
export function GetStockValue() {
    var [stockPrice, setStockPrice] = useState(1129);
    var [userInfo, setUserInfo] = useState({});
    var inputBox = useRef();
    debugger;
    var data = useRef(100)

    function scrollTop() {
        inputBox.current.scrollIntoView({ behavior: 'smooth'});
        inputBox.current.focus();
    }


    useEffect(function() {
        console.log("Component is rendered once");
        setInterval(function() {
            axios.get("https://priceapi.moneycontrol.com/pricefeed/bse/equitycash/SBI").then(function(response) {
                setStockPrice(response.data.data.pricecurrent);
                data.current = data.current + 1;
            });
        }, 2000);

        inputBox.current.value = 1000;
        inputBox.current.style.color = "red";

        data.current = 200;
    }, []);

    useEffect(function() {
        console.log("Component is rendered");
    });

    function changeValue(event) {
        setUserInfo({
            ...userInfo,
            [event.target.className]: event.target.value
        });
    }

    function refreshData() {
        axios.get("https://priceapi.moneycontrol.com/pricefeed/bse/equitycash/SBI").then(function(response) {
            setStockPrice(response.data.data.pricecurrent);
        });
    }

    return (
        <div>
            {JSON.stringify(userInfo)}<br/><br/>
            Enter User Name:<input type="text" className="userName" value={userInfo.userName} onChange={changeValue} /><br/><br/>
            Enter User Age:<input ref={inputBox} type="text" className="userAge" value={userInfo.userAge} onChange={changeValue}/><br/><br/>
            Enter User Designation:<input type="text" className="userDesignation" value={userInfo.userDesignation} onChange={changeValue}/><br/><br/>
            Enter User Salary:<input type="text" className="salary" value={userInfo.salary} onChange={changeValue}/><br/><br/>
            Enter User Address:<input type="text" className="address" value={userInfo.address} onChange={changeValue}/><br/><br/>
            Enter User Street:<input type="text" className="street" value={userInfo.street} onChange={changeValue}/><br/><br/>
            Enter User Name:<input type="text" className="userName" value={userInfo.userName} onChange={changeValue} /><br/><br/>
            Enter User Age:<input type="text" className="userAge" value={userInfo.userAge} onChange={changeValue}/><br/><br/>
            
            <h1>The Price for SBI Stock is: {stockPrice}</h1>
            <input type="button" value="Refresh Data" onClick={refreshData} />
            <input type="button" value="Scroll to Top" onClick={scrollTop} />
        </div>
    )
}