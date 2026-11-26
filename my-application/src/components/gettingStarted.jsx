export function GettingStarted() {
    var userName = "Anshul Gupta"
    var age = 10;
    var random = Math.floor(Math.random() * 10);
    return (
        <>
            <h1>I am {userName} with age {age + 100}, My Random Number is {createRandomNumber()}</h1>
            <OtherFunction></OtherFunction>

        </>
    )
}

function createRandomNumber() {
    return Math.floor(Math.random() * 10)
}

function OtherFunction() {
    return (
        <h2>This is react getting started other Compo...</h2>
    )
}