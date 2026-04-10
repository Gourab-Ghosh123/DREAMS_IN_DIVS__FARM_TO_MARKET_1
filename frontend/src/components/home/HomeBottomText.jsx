/*import React from 'react'
import { Link } from 'react-router-dom'
const HomeBottomText = () => {
  return (
<div className='font-[font2] flex items-center justify-center gap-2'>

    <div className='border-2 hover:border-white-400 h-44 flex items-center px-10 border-white rounded-full uppercase transition'>
      <Link to='/projects' className='text-[4.5vw] mt-6 hover:text-green-400'>Scan QR</Link>
    </div>

    <div className='border-2 hover:border-green-400 h-44 flex items-center px-10 border-white rounded-full uppercase transition'>
        <Link to='/agence' className='text-[4.5vw] mt-6 hover:text-green-400'>Track Product</Link>
    </div>
      
</div>
   
  )
}

export default HomeBottomText */


import React from 'react'
import { Link } from 'react-router-dom'

const HomeBottomText = () => {
  return (
<div className='font-[font2] flex items-center justify-center gap-2'>

    <div className='border-2 hover:border-green-400 h-44 flex items-center px-10 border-white rounded-full uppercase transition bg-black bg-opacity-50 backdrop-blur-sm'>
      <Link to='/scan-qr' className='text-[4.5vw] mt-6 hover:text-green-400 text-white'>Scan QR</Link>
    </div>

    <div className='border-2 hover:border-green-400 h-44 flex items-center px-10 border-white rounded-full uppercase transition bg-black bg-opacity-50 backdrop-blur-sm'>
        <Link to='/supply-chain' className='text-[4.5vw] mt-6 hover:text-green-400 text-white'>Track Product</Link>
    </div>
      
</div>
  )
}

export default HomeBottomText