import React, { useContext } from 'react'
import { mycontext } from '../App';
import './completPage.css'

const CompletPage = () => {
  const { compData = [], setcompData, setcompCount } = useContext(mycontext)

  function removeCompleted(idx) {
    setcompData(prev => prev.filter((_, i) => i !== idx))
    setcompCount(prev => Math.max(0, prev - 1))
    console.log('removed completed idx:', idx)
  }

  return (
    <div className='compcont'>
      <h1 className='title'>Completed</h1>
      <div className='noteCont'>
        {compData.map((note, idx) => (
          <div className="notes" key={idx}>
            <h1>{note.task}</h1>
            <h3>{note.description}</h3>
            <button onClick={() => removeCompleted(idx)} className="remove-btn">
              <i className="fa-solid fa-xmark"></i>
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default CompletPage
