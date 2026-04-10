import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import React, { useRef } from 'react'
import { ScrollTrigger } from 'gsap/all'


const Agence = () => {

  gsap.registerPlugin(ScrollTrigger)

 const imageDivRef =  useRef(null)

 const imageRef = useRef(null)

 const imageArray = [
  'https://tse2.mm.bing.net/th/id/OIP.UMBwncJtMNPh9YP19zVy3wHaMi?rs=1&pid=ImgDetMain&o=7&rm=3',
  'https://images.rawpixel.com/image_social_landscape/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDI0LTAxL3Jhd3BpeGVsb2ZmaWNlMTJfcGhvdG9fb2ZfYW5faW5kaWFuX2Zhcm1lcl9kb2luZ19hZ3JpY3VsdHVyZV9zbV84M2Y5ODI4MC05MGFlLTRmZTEtOWQ3NS0xMjM4MWI5MTMxZjZfMS5qcGc.jpg',
  'https://my3miasto.pl/wp-content/uploads/2023/11/Dieta-vege-korzysci-zasady-i-wskazowki-dla-osob-stosujacych-diete-weganska.jpg'
 ]

 useGSAP(function(){
  gsap.to(imageDivRef.current,{
    scrollTrigger: {
      trigger:imageDivRef.current,
      markers:true,
      start: 'top 20%',
      end:'top -70%',
      pin:true,
      pinSpacing:true,
      pinReparent:true,
      pinType: 'transform',
      scrub:true,
      anticipatePin:1,
      invalidateOnRefresh:true,
      onUpdate: (elem) =>{
        
        const imageIndex = Math.min(
          imageArray.length -1,
          Math.floor(elem.progress * imageArray.length)
        )
       if(imageRef.current) {
        imageRef.current.src = imageArray[imageIndex]
       }
      }
    }
  })
 })


  return (
<div>
  <div className='section1'>
    <div ref={imageDivRef} className='absolute overflow-hidden h-[27vw] rounded-4xl w-[18vw]  top-80 left-[30vw]'>
      <img ref={imageRef} className='h-full object-cover w-full' src='https://k72.ca/images/teamMembers/Carl_480x640.jpg?w=480&h=640&fit=crop&s=f0a84706bc91a6f505e8ad35f520f0b7'></img>
    </div>
    <div className='relative font-[font2]'>
      <div className='mt-[65vh]'>
        <h1 className='text-[20vw] text-center uppercase leading-[19vw]'>seventy <br />
          Two</h1>
      </div>

      <div className='pl-[40%] mt-20'>
        <p className='text-5xl'>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;We’re inquisitive and open-minded, and we make sure creativity crowds out ego from every corner. A brand is a living thing, with values, a personality and a story. If we ignore that, we can achieve short-term success, but not influence that goes the distance. We bring that perspective to every brand story we help tell</p>
      </div>
    </div>
  </div> 


<div className='section2 h-screen'>

</div>

</div>
  )
}




export default Agence