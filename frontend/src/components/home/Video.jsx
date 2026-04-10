import React from 'react'

const Video = () => {
  return (
    <div className="h-screen w-full overflow-hidden">
      <video
        className="h-full w-full object-cover"
        autoPlay
        loop
        muted
        playsInline
      >
        <source src="/videoo.mp4" type="video/mp4" />
      </video>
    </div>
  )
}

export default Video