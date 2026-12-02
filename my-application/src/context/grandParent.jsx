import { Parent } from "./parent";
import { useState, useEffect, createContext } from "react";
import { GenerationalInfo } from "./preserveData";
import { GrandGrandChild } from "./grandGrandChild";

// Context: React 15 - Experimental Context API 
export function GrandParent() {
    var [generationalInfo, setGenerationalInfo] = useState({
        village: "Haryana",
        surName: "Gupta",
    });

    function updateData() {
        setGenerationalInfo({
            village: "Punjab",
            surName: "Singh",
        });
    }

    return (
        <div>
            <GenerationalInfo.Provider value={{
                generationalInfo: generationalInfo, 
                setGenerationalInfo: setGenerationalInfo,
                updateData: updateData
            }}>
                <h1>Grand Parent Component: {generationalInfo.village}</h1>
                <h2>Grand Parent Component: {generationalInfo.surName}</h2>
                <input type="button" value="Update Data" onClick={updateData} />
                <hr/>
                
                <Parent 
                    surName={generationalInfo.surName}>
                </Parent>
            </GenerationalInfo.Provider><hr/>
        </div>
    )
}   