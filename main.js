let pulse = 0
let clickAmount = 1
let doublePBA = 0
let triplePBA = 0
let doublePBP = 100
let triplePBP = 5000

function clickedButton(){
	pulse += clickAmount
  document.getElementById("pulseAmount").innerHTML = pulse + " Pulse"
}

function boughtPD(){
	if(pulse >= doublePBP){
  	clickAmount *= 2
		pulse -= doublePBP
    doublePBA += 1
    doublePBP *= 3
    document.getElementById("pulseAmount").innerHTML = pulse + " Pulse"
    document.getElementById("doublePAmount").innerHTML = "Bought amount: " + doublePBA + " x"
    document.getElementById("doublePBuy").innerHTML = "Pulse Doubler! Doubles the amount of Pulse you produce. Price: " + doublePBP + "p"
  }
}
function boughtPT(){
	if(pulse >= triplePBP){
  	clickAmount *= 3
		pulse -= triplePBP
    triplePBA += 1
    triplePBP *= 5
    document.getElementById("pulseAmount").innerHTML = pulse + " Pulse"
  	document.getElementById("triplePAmount").innerHTML = "Bought amount: " + triplePBA + " x"
    document.getElementById("triplePBuy").innerHTML = "Pulse Tripler! Triples the amount of Pulse you produce. Price: " + triplePBP + "p"
  }
}
