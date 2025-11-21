// const Statebase = ()=>{
//   return (
//     // <h2>스테이트베이스</h2>
    
//   )
//   }
   



  /**
   * 버튼을 눌렀을떄 카운트 되는 상태
   * 1씩증가
   * useState
   * const[state, setState] = useState(intitavalue);
   * state 현재 상태값
   * setState : 상태를 바꾸는 함수
   * intitavalue 초기값
   * 비동기식, 배치처리
   * state 값이 즉시 변경되지 않는다.
   */
  import { useState } from "react";
  const StateBase = ()=>{
  // let count = 0;
  // const add =  ()=>{
  //   count++;
  // console.log(count);
  // }

  const [count, setCount] = useState(0);
  const add = () =>
    {
    setCount((prev)=>{return prev+1}); //1
    setCount((prev)=>{return prev+1}); //1
    setCount((prev)=>{return prev+1}); //1
    setCount( aaa=> aaa+1); //1
      //aaa 내용은 리턴이 생략된 내용- 확인해보는방법복습

    //위처럼 처리시 값을 받아서 처리 하기에 값이 3씩 증가

    //아래처럼 하면 값을 받아서 처리가 되지 않아서 적용 X
    // setCount(count+1);
    // setCount(count+1);
    // setCount(count+1);
  }

  return(
    <div className="stat-base">
      <p>{count}</p>
      <button onClick={add}>클릭
      </button>
    </div>
  )
  }
  export default StateBase;