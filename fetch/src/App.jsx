import React, { useState } from 'react'
import { useDispatch,useSelector } from 'react-redux'
import {fetchUsers} from './redux/slice/fetchs'

function App() {
  const dispatch=useDispatch()
  const {isLoading,data,isError}=useSelector((state)=>state.fetchs)
  const[searchId,setSearchId]=useState('')

  const filtered=data?.filter((user)=>
    user.id===Number(searchId)
  )

  if(isLoading){
    return<h1>loading...</h1>
  }
  if(isError){
    return<h1>error fetching data</h1>
  }
  return (
    <div>
      <input type='text' value={searchId} onChange={(e)=>setSearchId(e.target.value)}></input>

     <button onClick={(e)=>dispatch(fetchUsers())}>getdata</button>

     {(searchId?filtered:data)?.map((user)=>(
      <li key={user.id}>{user.name}</li>
      ))}

    </div>
    
  


  )
}

export default App