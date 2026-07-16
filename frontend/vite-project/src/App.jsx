import { useState,useEffect } from 'react'
import axios from 'axios'


function App() {
  const [notes, setnotes] = useState([])

function handlesubmit(e){
    e.preventDefault()
    const {title,description}=e.target.elements;
    console.log(title.value,description.value);
    axios.post("http://localhost:3000/api/notes",{
      title:title.value,
      description:description.value
    })
    .then(res=>{
      console.log(res.data)
      fetchnotes();
    })
    
}
function fetchnotes(){
  axios.get("http://localhost:3000/api/notes")
  .then(res=>{
    console.log(res.data)
    setnotes(res.data.notes);
  })
}
useEffect(()=>{
    fetchnotes();
},[])

function handledeletenotes(noteId){
  axios.delete("http://localhost:3000/api/notes/"+noteId)
  .then(res=>{
    console.log(res.data)
    fetchnotes();
  })
}

  return (
  
    <>
    <form className='create_note' onSubmit={handlesubmit}>
      <input name='title' type="text" placeholder='Enter title' />
      <input  name='description' type="text" placeholder='Enter descrption' />
      <button>create notes</button>
    </form>
      <div className='notes' >
        {
          notes.map((note)=>( 
        <div className='note' key={note._id}>
          <h1>{note.title}</h1>
          <p>{note.description}</p>
          <button onClick={()=>{handledeletenotes(note._id)}}>delete</button>
        </div>
          ))
}
      </div>
    </>
  )
}

export default App
