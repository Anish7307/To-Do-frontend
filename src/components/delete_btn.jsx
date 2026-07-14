import React from 'react'
import Styles from './delete_btn.module.css'
const delete_btn = () => {
  return (
     <button className={`btn btn-danger ${Styles.btn}`}>Delete</button>
  )
}

export default delete_btn