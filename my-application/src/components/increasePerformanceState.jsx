import { useState, useCallback, useMemo, useRef } from "react";

// Use Cache to preserve the already calculated values...

export function IncreasePerformance() {
  
    var [count, setCount] = useState(0);
    var [maxValue, setMaxValue] = useState(1000000000);
    var [cacheData, setCacheData] = useState({});

    var increaseCount = useCallback(() => {
        setCount(count => count + 1);
    }, []);

    function increaseCounter() {
        setMaxValue(maxValue + 1);
    }

    function decreaseCounter() {
        setMaxValue(maxValue - 1);
    }

    var sum = useMemo(() => {

        debugger;
        if(cacheData[maxValue]) {
            return cacheData[maxValue];
        }

        var total = 0;
        for(let i =0; i< maxValue; i++ ) {
            total += i
        }

        setCacheData({
            ...cacheData,
            [maxValue]: total
        })

        return total;
    }, [maxValue])


    return (
        <div>
            <h1> Count: {count} </h1>
            <h2>Sum: {sum}</h2>
            <button onClick={increaseCount}>Increase Count</button><br/><br/>

            <h2>Max Value is: {maxValue}</h2>
            <input type="button" value="Increase Count" onClick={increaseCounter} />
            <input type="button" value="Decrease Count" onClick={decreaseCounter} />
        </div>
    )
}