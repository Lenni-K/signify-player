import Container from "../../components/container/Container"
import "./Timeleft.css"
import buh from "./buh.jpg"
import background from "./background.jpg"


function Timeleft(props) {
  var countDownDate = new Date("Dec 24, 2026 00:00:00").getTime();

  var x = setInterval(function() {
    var now = new Date().getTime();
    var distance = countDownDate - now;

    var days = Math.floor(distance / (1000 * 60 * 60 * 24));
    var hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    var minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    var seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById("testi").innerHTML = days + "d " + hours + "h " + minutes + "m " + seconds + "s ";
    
    if (distance < 0) {
      clearInterval(x);
      document.getElementById("testi").innerHTML = "0d 0h 0m 0s ";
    }
  }, 1000);
  
  return (
    <Container className="epic-image" backgroundImage={background}>
      <div className="text-container">
        <div className="content">
          <div className="otsikko">
            <h2>Aikaa jouluun</h2>
          </div>
          <h1 id="testi"></h1>
        </div>
      </div>
    </Container>
  )
}

export default Timeleft