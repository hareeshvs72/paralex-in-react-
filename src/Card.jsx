import React from 'react'

function Card({cards}) {
  return (
   <>
       {/* <div className='container-fluid my-4'>
            <div className="row">
                {
                    cards.map((item,index)=>(
                         <div className="col-md-4" key={index}>
                    <div className='card shadow  p-4 m-2' style={{width:'28rem', height:'28rem'}} >
                       <div className='d-flex align-items-center justify-content-evenly p-2    '>
                            <p className='d-flex align-items-center justify-content-center bg-dark  p-3 mx-2 text-light'style={{  borderRadius:'50%' }} >{item.id}</p>
                            <h1>{item.title}</h1>
                       </div>
                        <p className='text-justify'>{item.body}</p>
    
                    </div>
                </div>
                    ))}
                    
                   
               
                   
                  
            </div>
       </div> */}
   </>
  )
}

export default Card