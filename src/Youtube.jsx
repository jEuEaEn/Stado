import React from "react";
import like from "./assets/like.png"
import dislike from "./assets/dislike.png"
import { useState } from "react"
import "./assets/video.css"
function Youtube({Vi, Titulo}){
        
        const [contator, setContator] = useState(0)

        function aumento(){
            setContator(contator+1)
        }

    return(
        <div id="Video">
            <video width={800} height={400} controls>
                <source src={Vi} type="" />
            </video>
            <h3>{Titulo}</h3>
            <p>{contator}</p>
            <button onClick={aumento}><img id="imga" src={like} alt="Like" /></button>
            <button><img id="imga" src={dislike} alt="DisLike" /></button>
        </div>
    )
}


export default Youtube