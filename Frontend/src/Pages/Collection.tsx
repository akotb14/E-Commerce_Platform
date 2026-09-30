import React, {  useState } from 'react'
import SiderBar from '../Components/CollectionComponents/SiderBar'
import CollectionItems from '../Components/CollectionComponents/CollectionItems'
import SearchBar from '../Components/CollectionComponents/SearchBar';


const Collection = () => {
  const [filterMenu, setFilterMenu] = useState(true);
  const [search , setSearch] = useState('')
  

  const handleProductClick = (filter: boolean) => {
    setFilterMenu(filter);
    console.log(filterMenu);
  };
  return (
    <div className='border-t'>
      <SearchBar search={search} setSearch={setSearch}/>
      <div className={`${filterMenu ? "sm:grid-cols-[0fr_6fr]" :"sm:grid-cols-[1fr_5fr]"} sm:grid grid-cols-[1fr_4fr] gap-14 flex flex-col  pt-14`}>
        <SiderBar 
        onHandleProductClick={handleProductClick}  
        />
        <CollectionItems 
       search={search} 
       filterMenu ={filterMenu}
        />
      </div>
    </div>
   
  )
}

export default Collection