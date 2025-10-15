"use client"

import React from 'react'

const page = () => {
  return (
    <div>
        
    <div className='container'>
        <h1>This is about me</h1>
        <p>Hey I am a good boy</p>

        <style jsx >
            {`
                .container{
                    background-color : purple;
                    padding:12px;
                    margin : 12px
                    color:white;
                    }
                    `}
        </style>
    </div>
    <div className="container">
        <h1>Hey I am good</h1>
    </div>
    </div>
  )
}

export default page