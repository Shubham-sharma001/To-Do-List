import React, { useContext, useRef, useState } from 'react'
import './stickywall.css'
import NotePage from './NotePage';
import { mycontext } from '../App';

const Stickywall = () => {
  const {array,setarray,noteCount,setnoteCount,compData,setcompData,compCount,setcompCount}=useContext(mycontext)
  // const [array, setarray] = useState([]);
  const [id, setid] = useState(0)
  const myref=useRef(null);
  const [visible, setvisible] = useState(false)

  function addnote(){
    if(!visible){
      setvisible(true)
      myref.current.style.display='block';
    }else{
      setvisible(false)
      myref.current.style.display='none';
    }
  }
  
  
  function collectData(e){
    e.preventDefault();
    // console.log(e)
    if(!e.target[0].value==''){
      let _data=e.target[0].value;
      let desc=e.target[1].value;
      console.log(e.target[0].value);
      console.log(e.target[1].value);
      setarray((prev)=>[...prev,{task:_data,description:desc}])
      console.log(array)
      e.target[0].value='';
      e.target[1].value='';
      setnoteCount(array.length+1)
      addnote()
    }else{
      alert('Title required');
    }
  }                                             
  return (
    <div className='stickywall'>
        <h1 className='title'>Sticky Wall</h1>
        <NotePage />
        <div ref={myref} className="popup">
          <h1 className='addto-do'>Add to-do</h1>
          <form onSubmit={(e)=>{collectData(e)}}>
            <input type="text" name="goal" id="goal" placeholder='Add Task... '/>
            <textarea name="" id="descrip" placeholder='Add Description about task...' rows={3}></textarea>
            <button className='addbtn'>Add</button>
          </form>
        </div>
        <button onClick={addnote} className='button'><i className="fa-solid fa-plus"></i></button>
    </div>
  )
}

export default Stickywall