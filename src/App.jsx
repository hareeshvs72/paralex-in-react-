

import top from "./assets/top.png"
import bottom from "./assets/boottom.png"
import './App.css'
import { Parallax, ParallaxLayer } from '@react-spring/parallax'
import Textbox from './Textbox'
import Infinity from "./Infinity"
import { useEffect, useRef, useState } from "react"


function App() {
    const [scrollHeight ,setScrollHeight] = useState("")
    const parallexHeight = useRef(null)
  //  const handileScrollBar = ()=>{
  //    console.log( );
     
  //  }
  useEffect(()=>{
    // setScrollHeight( window.addEventListener("scroll", handileScrollBar))
     
  },[])

  return (
    <>
      <div id='container'>
        <Parallax pages={1.8} ref={parallexHeight} >
          <ParallaxLayer offset={0} speed={0.2}  id='top' style={{backgroundImage:`url(${top})`, backgroundSize: 'cover'}} ></ParallaxLayer>

          
            <ParallaxLayer offset={0} speed={0.4} style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            bottom:0,
            
          }}  >
             <h1 id='text' className='text-center'>Parallex Effect</h1>
          </ParallaxLayer>

              <ParallaxLayer id='bottom'
          offset={0} 
          speed={.8}
          style={{
            backgroundImage: `url(${bottom})`,
            backgroundSize: 'cover',
            
          }}
        /> 
       
            
         <ParallaxLayer  offset={.8} speed={.5} >
                   <Textbox/>
         </ParallaxLayer>


          {/* <ParallaxLayer  offset={1.9} speed={.5} >
                   <Infinity scrollHeight={scrollHeight}/>
         </ParallaxLayer> */}

        </Parallax>
         
      </div>
     
       
      

    </>
  )
}

export default App
