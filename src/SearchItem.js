import React from "react";

const SearchItem=({search,setSearch})=>{
    return (
    <div>
        <form className="searchForm" onSubmit={(e)=>e.preventDefault()}>
            <input 
            type="search"
            aria-label="Search"
            placeholder="Search Item"
            value={search}
            onChange={(e)=>setSearch(e.target.value)}
            />
        </form>
    </div>
    );
}
export default SearchItem;