import Props from "./day1/Props";
const App = ()=>{
  return (
<div>
<h1>리액트실습</h1>
<Props user ='춘향이' text='첫번쨰' idx='1' />
<Props user ='홍길동' text='두번쨰' idx='2' />
<Props user ='갑순이' text='세번쨰' idx={3} />
{/* 숫자로 보여줄때 {}안에 숫자 넣기 */}
</div>
  );
}

export default App;