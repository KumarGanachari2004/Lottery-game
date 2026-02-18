import {useState} from "react";

export default function LudoBoard(){
    let [moves,setMoves]=useState({blue:0,red:0,yellow:0,Green:0});
    let [arr,SetArr]=useState(["no moves"]);
    

    let updateBlue = () => {
        // console.log(`moves.blue = ${moves.blue}`);
        // setMoves((prevMoves)  => {
        //     return { ...prevMoves, blue:prevMoves.blue+1}
        // });
        //arr.push("blue moves");
        SetArr((prevArr)=>{
            return [...prevArr,"blue  moves"];
        });
        console.log(arr);
    }
     let updateRed = () => {
        console.log(`moves.red = ${moves.red}`);
        setMoves((prevMoves)  => {
            return { ...prevMoves, red:prevMoves.red+1}
        });
    }
     let updateYellow = () => {
        console.log(`moves.yellow = ${moves.yellow}`);
        setMoves((prevMoves)  => {
            return { ...prevMoves, yellow:prevMoves.yellow+1}
        });
    }
     let updateGreen = () => {
        console.log(`moves.Green = ${moves.Green}`);
        setMoves((prevMoves)  => {
            return { ...prevMoves, Green:prevMoves.Green+1}
        });
    }

    return  (
        <div>
        <p>Game Begins</p>
        <p>{arr}</p>
        <div className="board">
            <p>Blue Moves={moves.blue}</p>
            <button style={{backgroundColor:"blue"}} onClick={updateBlue}>+1</button>
            <p>Yellow Moves={moves.yellow}</p>
            <button style={{backgroundColor:"yellow",color:"black"}} onClick={updateYellow}>+1</button>
            <p>red Moves={moves.red}</p>
            <button style={{backgroundColor:"red"}} onClick={updateRed}>+1</button>
            <p>green Moves={moves.Green}</p>
            <button style={{backgroundColor:"green"}} onClick={updateGreen}>+1</button>
        </div>
        </div>
    )
}