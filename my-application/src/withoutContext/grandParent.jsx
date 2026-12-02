import { Parent } from "./parent";
import { useState, useEffect } from "react";
export function GrandParent() {
    var [generationalInfo, setGenerationalInfo] = useState({
        village: "Haryana",
        surName: "Gupta",
    });
    var [userAge, setUserAge] = useState(20);
    var [salaryArray, setSalaryArray] = useState([10000, 20000, 30000]);
    var [count, setCount] = useState(0);

    useEffect(() => {
        setInterval(() => {
            setCount(count => count + 1);
        }, 1000);
    }, []);

    return (
        <div>
            <h1>Grand Parent Component: {generationalInfo.village}</h1>
            <h2>User Age: {userAge}</h2>
            <input type="button" value="Get Info" onClick={() => alert(salaryArray)} />
            <input type="button" value="Get Info Salary" onClick={() => alert(JSON.stringify(generationalInfo))} />
            <input type="button" value="Get User Age" onClick={() => alert(userAge)} />
            <input type="button" value="Modify Age" onClick={() => setUserAge(300)} />
            <h1>Count: {count}</h1>
            <hr/>

            <Parent 
                setUserAge={setUserAge}
                {...generationalInfo}
                salaryArray={[...salaryArray]} 
                count={count}
                userAge={userAge}>
            </Parent>
            
        </div>
    )
}   