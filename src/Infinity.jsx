import React, { useEffect, useState } from 'react'
import Card from './Card'





function Infinity({scrollHeight}) {
  const [ cards , setcards] = useState([])
   const fetchApi = async (page , limit)=>{
    const response = await fetch(`https://jsonplaceholder.typicode.com/posts?_page=1&_limit=9`)
     const data = await response.json()
   //   console.log(data)
     setcards(data)
  }
  console.log(cards)
  useEffect(()=>{
     fetchApi()
  },[])

  console.log(scrollHeight);
  
  
  return (
    <>
    
    <Card cards={cards}  />
    
    </>
  )
}

export default Infinity