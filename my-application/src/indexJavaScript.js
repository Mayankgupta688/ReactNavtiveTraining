import ReactDOM from 'react-dom/client';
import React from "react"

var create = React.createElement;

function createComponent(elementType, content) {
    create(elementType, {}, content);
}

ReactDOM.createRoot(document.getElementById('root')).render((
    create("div", {}, [
        createComponent("h1", "This is React Component"),
        createComponent("h2","This is React getting started...")
    ])
));



{/* 
    <div>This is the Div I want to render</div>
    
    <div className="my_class">
    <h1>This is React Component</h1>
    <h2>This is React getting started...</h2>
</div> */}