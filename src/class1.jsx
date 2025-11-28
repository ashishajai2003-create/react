import {usestate} from 'react';
import 1 from "./component1.jsx";

function App() {
     const [count, setCount] = useState(0);
     let a=10;
     function f1(){
          console.log("Function called");
     }
     let arr=[1,2,3,4,5];
     let obj={name:"John", age:30};
     return (
          <div>
               <h1>Welcome to the App</h1>
               <button onClick={() => setCount((count)=> count+1)}>
                    Count is {count}
               </button>
               <Demo1 a={a} f1={f1} arr={arr}></Demo1>
               {/*key={value}*/}
          </div>
     );
}

export default App;