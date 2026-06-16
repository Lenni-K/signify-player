import Container from "../../components/container/Container"
import "./Timeleft.css"
import buh from "./buh.jpg"
import background from "./background.jpg"
import arrow from "./arrow.png"
import arrowleft from "./arrow2.png"
import { useState } from "react"



let num = 0

function Timeleft(props) {

  // Laske aikaa annettuun päivämäärään
  var countDownDate = new Date("Dec 24, 2026 00:00:00").getTime();

  var x = setInterval(function() {
    var now = new Date().getTime();
    var distance = countDownDate - now;

    var days = Math.floor(distance / (1000 * 60 * 60 * 24));
    var hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    var minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    var seconds = Math.floor((distance % (1000 * 60)) / 1000);

    //document.getElementById("testi").innerHTML = days + "d " + hours + "h " + minutes + "m " + seconds + "s ";
    document.getElementById("päivät").innerHTML = days + "d" + "&nbsp;";
    document.getElementById("tuntia").innerHTML = hours + "h" + "&nbsp;";
    document.getElementById("minuuttia").innerHTML = minutes + "m" + "&nbsp;";
    document.getElementById("sekunttia").innerHTML = seconds + "s" + "&nbsp;";    
    if (distance < 0) {
      clearInterval(x);
      document.getElementById("päivät").innerHTML = "0d 0h 0m 0s ";
    }
  }, 1000);

  // Valinta laatikkojen toiminta
  function checked(value, tunniste) {

    var check = document.getElementById(tunniste).checked;
    if (check == true) {
      document.getElementById(value).style.display = "none";
    }
    if (check == false) {
      document.getElementById(value).style.display = "block";
    }

  
  }

  //tautakuvan vaihto
  const [background, setBackground] = useState("/src/scenes/scene-timeleft/background.jpg");


  function vaihto(suunta) {
    if (suunta == "eteen") {
      num = num + 1
      changeBackground()
    }
    if (suunta == "taakse") {
      num = num - 1
      changeBackground()
    }

  }
  function changeBackground() {
    if (num == 0) {
      setBackground("/src/scenes/scene-timeleft/background.jpg");
    }
    if (num == 1) {
      setBackground("/src/scenes/scene-timeleft/yötauta.jpg");

    }
    if (num == 2) {
      setBackground("/src/scenes/scene-timeleft/vuoritausta.jpg");
    }
    if (num == 3) {
      setBackground("/src/scenes/scene-timeleft/vesitausta.jpg");
    }
    if (num == 4) {
      setBackground("/src/scenes/scene-timeleft/hienotausta.jpg");
    }
        if (num == 5) {
      setBackground("/src/scenes/scene-timeleft/towntausta.jpg");
    }


    if (num == -1) {
      num = 5
      changeBackground()
    }
    if (num == 6) {
      num = 0
      changeBackground()
    }
  }

  return (
    <div
      style={{
        backgroundImage: `url(${background})`,
        backgroundSize: "cover",
        height: "100%",
      }}
      >
        <div className="epic-image">
          <div className="text-container">
            <div className="content">
              <div className="otsikko">
                <h2>Aikaa jouluun</h2>
              </div>
              <div className="parent-element">
                  <h1 id="päivät"></h1>

                  <h1 id="tuntia"></h1>

                  <h1 id="minuuttia"></h1>

                  <h1 id="sekunttia"></h1>
              </div>
            </div>
            <div className="settings">
              <div className="minat">
                <input type="checkbox" id="minuutit" onClick={() => checked("minuuttia", "minuutit")} />
                <label>Piilota minuutit</label>
              </div>
              <div className="sekat">
                <input type="checkbox" id="sekuntti" onClick={() => checked("sekunttia", "sekuntti")} />
                <label>Piilota sekuntit</label>
              </div>
              <div className="taustakuva">
                <input type="image" src={arrowleft} id="taaksepäin" onClick={() => vaihto("taakse")}></input>
                <label>Taustakuvan vaihto</label>
                <input type="image" src={arrow} id="eteenpäin" onClick={() => vaihto("eteen")}></input>

              </div>
            </div>
          </div>
        </div>
      </div>
  )
}

export default Timeleft