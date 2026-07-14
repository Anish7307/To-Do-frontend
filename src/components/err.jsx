import React from 'react'

const err = ({err}) => {
  return (
    err.length===0&&<h3>no items</h3>
  )
}

export default err