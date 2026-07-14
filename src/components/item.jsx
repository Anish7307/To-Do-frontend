import React from 'react'
import Styles from './item.module.css'
const item = ({Listitem}) => {
  return (
  <ul className='list-group'>
        <li className={`list-group-item ${Styles.box}`} key={Listitem}>{Listitem}</li>
        </ul>
  )
}

export default item