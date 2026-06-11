import musicaLigera from "./assets/MusicaLigera.mp4"
import rapsody from "./assets/QueenBohemian.mp4"
import Youtube from "./Youtube.jsx"

function App() {
  
  

  return (
    <div>
      <Youtube Vi = {musicaLigera} Titulo = {"Musica Ligera"}/>
      <Youtube Vi = {rapsody} Titulo={"Bohemian Rapsody"} />
    </div>
  )
}

export default App
