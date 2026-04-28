import React from 'react'
import { useState } from 'react'

const Feed = () => {





    const [posts,setPosts]= useState([

        {
            _id:1,
            image:"https://ik.imagekit.io/earn56vpq/image_jOHPUvxHfB.jpg",
            caption:'logo image'
        }
    ])



  return (
    <div>
        
        git 
        posts.map((post)=>(
        <div key={post._id} className='post'>
        <img src={post.image} alt="" />
        <h5>{post.caption}</h5>

        </div>

        ))


        
      
    </div>
  )
}

export default Feed
