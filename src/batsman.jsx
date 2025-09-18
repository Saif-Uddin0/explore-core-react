import { useState } from "react"

export default function Batsman (){
    
    const [run , SetRuns] = useState(0);
    const [sixes , setSixes] = useState(0);
    const handleSingle =()=>{
        const singleR = run + 1;
        SetRuns(singleR);
    }
    const handleFour =()=>{
        const fourR = run + 4;
        SetRuns(fourR)
    }
    const handleSix =()=>{
        const sixR = run + 6;
        const totalSixes = sixes + 1;
        setSixes(totalSixes);
        SetRuns(sixR)
    }
    
    return(
        <div>
            <h3>Player : Bangla Desh</h3>
            <p><small>Sixes :{sixes}</small></p>
            {
                run>50 && <p>you are score half Century</p>
                
            }
            <h1>Score: {run}</h1>
            <button onClick={handleSingle}>Singles </button><br />
            <button onClick={handleFour}>Four : </button> <br />
            <button onClick={handleSix}>Six : </button>
        </div>
    )
}