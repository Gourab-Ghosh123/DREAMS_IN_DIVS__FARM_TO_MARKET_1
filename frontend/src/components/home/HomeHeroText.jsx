import React from 'react'

const HomeHeroText = () => {
  return (
    <div className='font-[font2] pt-5 text-center'>
        <div className='text-[6.5vw] justify-center flex items-center uppercase leading-[9.5vw]'>track your crops </div>

        <div className='text-[6.5vw] justify-center flex items-center uppercase leading-[8vw]'>
         from

          <div className='h-[10vw] w-[15vw] -mt-3 overflow-hidden rounded-full'>
          <video
            src="/vedio2.mp4"
            autoPlay
            loop
            muted
            playsInline
            className="h-full w-full object-cover"
          />
        </div>
           farm to
          </div>

        <div className='text-[6.5vw] justify-center flex items-center uppercase leading-[9.5vw]'>market</div>
    </div>
  )
}

export default HomeHeroText
