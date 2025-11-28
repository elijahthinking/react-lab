// import React from 'react'

const EventClick = () => {
  const handleClick = (event) => {
    // alert('버튼이 클릭되었습니다!')
    console.log(event.taget)

  return (
    <div className="click">
      <button onClick={handleClick}>클릭!</button>
      </div>
  )
}
}
export default EventClick