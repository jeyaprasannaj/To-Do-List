import React from "react";
import { FaTrashAlt } from "react-icons/fa";
const LineItem=({item,handleChange,handleDelete})=>{
    return (
        <li>
            <input type="checkbox" onChange={()=>handleChange(item.id)} checked={item.checked} />
            <label style={(item.checked)?{textDecoration:"line-through"}:{textDecoration:"none"}}>{item.item}</label>
            <FaTrashAlt onClick={()=>handleDelete(item.id)}
                role="button"
                tabIndex="0"/>
        </li>
    );
}
export default LineItem;