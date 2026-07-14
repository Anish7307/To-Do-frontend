import { useState } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';
import styles from './App.module.css';
import Box from './components/box';
import ErrorMsg from './components/err'
function App() {
  // let todo = [];
  let todo =["Breakfast","Homeworks","Revision","Study","Lunch","Dinner"]
  // let err = todo.length === 0?<h1>No items</h1>:null;
  return (
    <>
    <center>
      <h1>TO Do App</h1>
        <ErrorMsg err ={todo}></ErrorMsg>
      
      <input type="text" placeholder='add todo' className={styles.box} />
      <button className='btn btn-success'>add</button>
    <Box boxitems={todo}></Box>
    </center>
    </>
  )
}

export default App
