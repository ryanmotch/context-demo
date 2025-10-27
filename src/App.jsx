import {useGame} from "./gameContext";

import Field from "./Field";
import Scoreboard from "./Scoreboard";
import Welcome from "./welcome";




export default function App() {
  const {playing} = useGame();
  return(
  <>
    <h1>Whack a Mole</h1>
    {playing ? (
      <>
        <Scoreboard/>
        <Field />
      </>
    ): (
      <Welcome />
    )}
   </>
  );
    
    
  
 
}
