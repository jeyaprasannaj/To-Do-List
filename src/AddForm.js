import React from "react";
import { FaPlus } from "react-icons/fa";
const AddForm=({newItem,setNewItem,handleSubmit})=>{
    return (
        <form className="addForm" onSubmit={handleSubmit}>
            <input
            autoFocus
            type="text"
            aria-label="Enter a Task"
            placeholder="Add Item"
            value={newItem}
            onChange={(e)=>setNewItem(e.target.value)}
            required
            />
            <button type="submit" aria-label="Add Items">
                <FaPlus/>
            </button>
        </form>
    );
}
export default AddForm;