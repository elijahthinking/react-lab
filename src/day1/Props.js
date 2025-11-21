import "./props.css";
const Props =({user,text,idx})=>{

  return(
    <div className="card">
      <img
      src={`/images/img-0${idx}.png`}
      alt="카드이미지1"
      />
      <h2>{user}</h2>
      <p>{text}</p>
    </div>
  );
}

export default Props;