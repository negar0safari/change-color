let secondsElapsed = 0 ;
let interval = null;
const time = document.getElementById("time")

function setTime(){
  const minuts = Math.floor(secondsElapsed/60)
  const seconds = secondsElapsed % 60
  time.innerHTML = `${minuts}:${seconds}`
}

function timer(){
  secondsElapsed++;
  setTime()
}


function startclock(){
 interval = setInterval(timer, 1000)
}

function stopclock(){}

function resetclock(){}

