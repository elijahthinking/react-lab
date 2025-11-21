import { useState } from "react";

const Like = ()=>{
  const [likes, setLikes] = useState(0);
  const handleclick =  ()=>{
    setLikes(likes+1)
  } 

return (
 
  <div className="like">
  {/* <button onClick={handleClick}>:행운의_손가락:좋아요</button> */}
  <button onClick={()=>{setLikes(likes+1);}}>😍사랑해요</button>
  
    <span>{likes}</span>
  </div>
);
}

export default Like;




