export var headerStyle = {color: "blue", border: "1px solid green"};

export function GettingStarted() {
    var random = Math.floor(Math.random() * 30);
    var componentStyle = {
        color: "grey",
        borderTop: "1px solid black",
        padding: "10px",
        margin: "10px", 
        fontSize: random + "px"
    }

    return (
        <div>
            <h1 style={componentStyle}>This is the New Component for Styles</h1>
        </div>
    )
}