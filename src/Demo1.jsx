function Demo1({a,f1,arr}) {
  let ar1=[1,2,3,4,5];
ar1.join()
  let b=20;
  var c=30;
  f1();
  return (
    <div>
      <h2>This is Demo1 Component</h2>
      <h2 onClick={f1}>Prop #1{a}</h2>
      <h2>Prop #3{arr.join("hello")}</h2>
    </div>
  );
} 

export default Demo1;