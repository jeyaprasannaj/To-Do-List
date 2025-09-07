import React from "react";
    
import ItemList from "./ItemList";
const Content=({items,handleChange,handleDelete})=>{

    return (
        <div>
            {items.length?(
            <ItemList
            items={items}
            handleChange={handleChange}
            handleDelete={handleDelete}
            />
            ):<p style={{fontWeight:"bold",fontSize:"30px",textAlign:"center"}}>The List is Empty</p>
            }
        </div>
    );
}
export default Content;