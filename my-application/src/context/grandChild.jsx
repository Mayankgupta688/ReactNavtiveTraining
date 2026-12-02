import { useContext } from "react";
import { GenerationalInfo } from "./preserveData";

export function GrandChild() {
    var info = useContext(GenerationalInfo);

    function updateOtherData() {
        info.setGenerationalInfo({
            village: "Abc",
            surName: "BBC",
        });
    }

    return (
        <div>
            <h2>Grand Child Village: {info.generationalInfo.village}</h2>
            <h2>Grand Child Surname: {info.generationalInfo.surName}</h2>
            <input type="button" value="Update Data" onClick={info.updateData} />
            <input type="button" value="Update Data Internal" onClick={updateOtherData} />
        </div>
    )
}       