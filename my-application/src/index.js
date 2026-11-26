import ReactDOM from 'react-dom/client';
import React from "react"
import { GettingStarted } from './components/gettingStarted.jsx';

ReactDOM.createRoot(document.getElementById('root')).render(
    <div style={{border: '1px solid red', padding: "20px"}}>
        <h1>This is HTML Code</h1>
        <GettingStarted></GettingStarted>
    </div>
); 