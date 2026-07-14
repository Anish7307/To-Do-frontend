import React from 'react'
import Items from './item'
import BtnAdd from './add_btn'
import Delete_btn from './delete_btn'
// let todo =["Breakfast","Homework","Revision","Study","Lunch","Study","Dinner"]

const box = ({boxitems}) => {
  return (
<ul className='list-group'>
      
{boxitems.map((item)=>{
  return(<> 
  <div><Items key={item} Listitem={item}></Items>
  <BtnAdd/><Delete_btn/>
  </div>
  
  </>
  ) 
})}

    </ul>
  )
}

export default box