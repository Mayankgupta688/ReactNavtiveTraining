export var headerStyle = {color: "blue", border: "1px solid green"};

// Theme based out of Classes and Style File

export function GettingStarted(props) {
    var themeToApply = props.themeColor;
    var backgroundColor = "white";
    if(themeToApply === "Dark") {
        backgroundColor = "grey";
    }
    return (
        <div style={{backgroundColor: backgroundColor}}>
            <h1>This is React Component Component</h1>
            <h2> User Name is {props.userName}</h2>
            <h3>The Employee Age is {props.employee.employeeAge}</h3>
        </div>
    )
}