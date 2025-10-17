import React, { useContext} from 'react'
import './notePage.css'
import { mycontext } from '../App'
// import image from '../assets/'

const NotePage = () => {
  const {array,setarray,setnoteCount,compData,setcompData,compCount,setcompCount}=useContext(mycontext)
  
  function markasComplete(e,note,idx){
    setcompCount(compData.length+1)//manage completed array count
    let data=note.task//take data in variable
    let desc=note.description
    setcompData((prev)=>[...prev,{task:data,description:desc}])//Add more data in compData array 
     // remove from main array
    setarray(prev => prev.filter((_, i) => i !== idx))////Remove that perticular page from sticky wall array
    setnoteCount(prev => Math.max(0, prev - 1))//manage total note count on sticky wall
    console.log(idx)
  }

  return (
    <div className='noteCont'>
        {array.map((note,idx)=>{
            return(
                <div  className="notes" key={idx}>
                    <h1>{note.task}</h1>
                    <h3>{note.description}</h3>
                    <button  onClick={(e)=>{markasComplete(e,note,idx)}} className='done'>Complet</button>
                </div>
            )
        })}
    </div>
  )
}

export default NotePage