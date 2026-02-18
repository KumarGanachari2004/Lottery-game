import {useState} from "react";


function init(){
    console.log("Init was executed");
    return Math.random();
}
export default function Counter(){
   let [count, setCount]=useState(init);
    console.log("Componenet is re-rendered");
//    console.log(`count=${count}`);
   let inCount=()=>{
    setCount((curCount) =>{
        return curCount+1;
    } );
    // setCount((curCount) =>{
    //     return curCount+1;
    // } );
    // setCount((curCount) =>{
    //     return curCount+1;
    // } );
    // setCount(25);
    // console.log(`after inCount count=${count}`);
    //console.log(count);
   };
    
    
    return (
        <div>
        <h3>Count={count}</h3>
        <button onClick={inCount}>Increase count</button>
        </div>
    )
}