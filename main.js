let computerNum = 0;
let gobutton =document.getElementById("go-button")
let resultarea = document.getElementById("result-area")
let inputnumber = document.getElementById("input-number")
let chancearea = document.getElementById("chance-area")
let resetbutton = document.getElementById("reset-button")
let chances = 5
let history = []

gobutton.addEventListener("click",play)
resetbutton.addEventListener("click",reset)
inputnumber.addEventListener("focus", function (){inputnumber.value=""})


function pickRandomNum() {
    computerNum = Math.floor(Math.random()*100);
    console.log(`정답: ${computerNum}`)
}

function play() {
    let uservalue = inputnumber.value ;
    let gameover = false

    if(uservalue <1 || uservalue >100) {
        resultarea.textContent ="1과 100 사이의 숫자를 입력하세요"
        return ;
    }

    if(history.includes(uservalue)) {
        resultarea.textContent = "다른 숫자를 입력해주세요" 
        return ;
    }

    chances -- ;
    chancearea.textContent = `남은 기회는 ${chances}번 ㅋ` ;

    if(uservalue > computerNum) {
        resultarea.textContent ="Down!!";
    } else if (uservalue < computerNum) {
        resultarea.textContent ="Up!!";
    } else {
        resultarea.textContent ="맞추셨습니다!" ;
        gobutton.disabled = true
    }

    history.push(uservalue)


    if (chances <1) {
        gameover = true
    }

    if (gameover == true) {
        gobutton.disabled = true
    }
}

function reset(){
    pickRandomNum()
    resultarea.textContent ="숫자를 입력하세요"
    chancearea.textContent ="남은 기회는?"
    chances = 5
    gobutton.disabled = false
    gameover = false
    history = []
}

pickRandomNum()