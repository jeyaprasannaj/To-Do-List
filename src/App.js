import Header from './Header';
import Content from './Content';
import Footer from './Footer';
import { useState } from 'react';
import AddForm from './AddForm';
import SearchItem from './SearchItem';

function App() {
  const [items,setItems]=useState(
         JSON.parse(localStorage.getItem("To-Do list"))
      )
      const [newItem,setNewItem]=useState('');
      function handleSubmit(e){
        e.preventDefault()
        addItem(newItem);
        setNewItem("");  
      }
      function addItem(item){
        const id=items.length?items[items.length-1].id+1:1;
        const addItem={id:id,checked:false,item:item};
        const newList=[...items,addItem];
        setItems(newList);
        localStorage.setItem("To-Do list",JSON.stringify(newList))
      }

      function handleChange(id){
          const arr=items.map((item)=>
              item.id===id?{...item,checked:!item.checked}:item
          )
          setItems(arr);
          localStorage.setItem("To-Do list",JSON.stringify(arr))
      }
      function handleDelete(id){
          const arr=items.filter((item)=>item.id!==id)
          setItems(arr);
          localStorage.setItem("To-Do list",JSON.stringify(arr))
      }
      const [search,setSearch]=useState("")

  return (
    <div className="App">
      <Header/>
      <SearchItem
      search={search}
      setSearch={setSearch}
      />
      <AddForm
      newItem={newItem}
      setNewItem={setNewItem}
      handleSubmit={handleSubmit}
      />    
      <Content
      items={items.filter((item)=>(item.item.toLowerCase()).includes(search.toLowerCase()))}
      handleChange={handleChange}
      handleDelete={handleDelete}
      />
      <Footer
      length={items.length}
      />
    </div>
  );
}

export default App;
