import { useState } from 'react'
import './index.css'

import Cookies from 'js-cookie'

import { FcLike } from "react-icons/fc";
import { IoMdHeartEmpty } from "react-icons/io";

export const PostItem = ({ postDetails }) => {

  const {
    user_name,
    profile_pic,
    post_details,
    likes_count,
    post_id
  } = postDetails

  const [isLiked, setIsLiked]= useState(false)
  const [likesCount, setLikesCount] = useState(likes_count)


  /*const handleLikeClick = async()=> {
    const newLikeCount = isLiked ?( likesCount+1): (likesCount-1)
    setLikesCount(newLikeCount)
    setIsLiked(!isLiked)
   
    try{
      const jwtToken = Cookies.get("jwt_token")
      const url = `https://apis.ccbp.in/insta-share/posts/${post_id}/like`
      const options = {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${jwtToken}`
        },
        body: JSON.stringify({
          like_status: isLiked
        })
      }

      const response = await fetch(url, options)
      const data = await response.json()
      console.log(data)
    }catch(e){
      console.log(e.error_msg)
    }
  }*/

    const handleLikeClick = async () => {
      const updatedLikeStatus = !isLiked
      const newLikeCount = updatedLikeStatus 
        ? likesCount + 1 
        : likesCount - 1
    
      setIsLiked(updatedLikeStatus)
      setLikesCount(newLikeCount)
    
      try {
        const jwtToken = Cookies.get("jwt_token")
        const url = `https://apis.ccbp.in/insta-share/posts/${post_id}/like`
    
        const options = {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${jwtToken}`
          },
          body: JSON.stringify({
            like_status: updatedLikeStatus
          })
        }
    
        const response = await fetch(url, options)
        const data = await response.json()
        console.log(data)
      } catch (e) {
        console.log(e)
      }
    }
  return (
    <div className="post-details-container">
      <div className="post-user-details">
        <img
          src={profile_pic}
          alt="user-profile-img"
          className="post-user-profile-img"
        />
        <p>{user_name}</p>
      </div>

      <img
        src={post_details.image_url}
        alt="post"
        className="post-image"
      />

      <div className="like-sharable-icon-section" onClick={handleLikeClick}>
        {/* React Icons */}
        {isLiked ? (
          <FcLike />
        ): (<IoMdHeartEmpty />)}
      </div>

      <p>{likesCount} likes</p>
      <p>{post_details.caption}</p>
    </div>
  )
}