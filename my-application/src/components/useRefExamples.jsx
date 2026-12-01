import { useRef, useState, useEffect, useCallback } from 'react';
export function UseRefExamples() {
    var useRefReference = useRef(0);
    var userClicks = useRef(0);
    var referenceInput = useRef(null);
    var myInterval = useRef(null);
    var [stateVariable, setStateVariable] = useState(0);
    
    var myShowFunction = () => alert("Hello");
    
    var [count, setCount] = useState(0);

    useEffect(() => {
        window.addEventListener('click', () => {
            userClicks.current = userClicks.current + 1;
        });
    }, []);

    var increaseRefValue = useCallback(() => {
        useRefReference.current = useRefReference.current + 1;
        console.log("Current Value of Reference Variable is: " + useRefReference.current);
    });

    function increaseStateValue() {
        setStateVariable(stateVariable + 1);
        console.log("Current Value of stateVariable is: " + stateVariable);
    }

    function updateName() {
        referenceInput.current.value = "Meha";
        referenceInput.current.style.color = "green";
    }

    function showClick() {
        alert("Total Clicks on Window is: " + userClicks.current);
    }   


    function startCounter() {
        clearInterval(myInterval.current);
        myInterval.current = setInterval(function() {
            setCount(function(prevCount) {
                return prevCount + 1;
            });
        }, 1000);
    }

    function stopCounter() {
        clearInterval(myInterval.current);
    }

    function showAlert() {
        alert("Hello");
    }

    return (
        <div>
            <h1>The value of Reference Variable is: {useRefReference.current}</h1>
            <h1>The value of State Variable is: {stateVariable}</h1>
            Enter Name <input type="text" ref={referenceInput} /><br/><br/>
            <input type="button" value="Update Name" onClick={updateName} />
            <input type="button" value="Increment Reference Variable" onClick={increaseRefValue} />
            <input type="button" value="Increment State Variable" onClick={increaseStateValue} />
            <input type="button" value="Submit" onClick={showClick} /> <br/><br/>

            <h1>Count: {count}</h1>
            <input type="button" value="Increment Count" onClick={startCounter} />
            <input type="button" value="Decrement Count" onClick={stopCounter} /><br/><br/>
            <input type="button" value="Show Alert" onClick={function showHello() { alert("Hello"); }} />
            <input type="button" value="Show Alert Arrow" onClick={() => alert("Hello")} />

        </div>
    )
}