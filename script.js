const coinsDisplay = document.querySelector(".coins")
const betAmountInput = document.querySelector(".bet-amount")
const betLowBtn = document.querySelector(".bet-low-btn")
const betHighBtn = document.querySelector(".bet-high-btn")
const betExactNumBtn = document.querySelector(".bet-exact-num-btn")
const exactNumInput = document.querySelector(".exact-num-input")
const rollDiceBtn = document.querySelector(".roll-dice-btn")
const rolledNumResultDisplay = document.querySelector(".rolled-num-result")
const coinsResultDisplay = document.querySelector(".coins-result")

let coins = 100
updateElementDisplay(coinsDisplay, "Coins: " + coins)

let betAmount = 0
let betType = ""
let exactNumber = 0
let diceRoll = 0
let coinsWon = 0

rollDiceBtn.addEventListener("click", () => {
    betAmount = Number(betAmountInput.value)
    exactNumber = Number(exactNumInput.value)

    diceRoll = randomNumberInt(1, 6)

    coins -= betAmount
    updateElementDisplay(coinsDisplay, `Coins: ${coins}`)

    if (betType === "Low") {
        if (diceRoll >= 1 && diceRoll <= 3) {
            coinsWon = (betAmount * 2)
            console.log("Win")
        } else {
            console.log("Lose")
        }
    } else if (betType === "High") {
        if (diceRoll >= 4 && diceRoll <= 6) {
            coinsWon = (betAmount * 2)
            console.log("Win")
        } else {
            console.log("Lose")
        }
    } else {
        if (exactNumber == diceRoll) {
            coinsWon = (betAmount * 6)
            console.log("Win")
        } else {
            console.log("Lose")
        }
    }

    coins += coinsWon
    console.log(coins)
    
    updateElementDisplay(coinsDisplay, `Coins: ${coins}`)
    updateElementDisplay(rolledNumResultDisplay, `The rolled number is ${diceRoll}`)

    if (coinsWon == 0){
        updateElementDisplay(coinsResultDisplay, `Lost -${betAmount} coins`)
    } else {
        updateElementDisplay(coinsResultDisplay, `Won +${coinsWon} coins`)
    }

    console.log(`${betAmount}, ${betType}, ${exactNumber}, ${diceRoll}, ${coinsWon}`)
    coinsWon = 0
})

betLowBtn.addEventListener("click", () => {
    betType = "Low"
    disableElement(exactNumInput, true)
})

betHighBtn.addEventListener("click", () => {
    betType = "High"
    disableElement(exactNumInput, true)
})

betExactNumBtn.addEventListener("click", () => {
    betType = "Exact Num"
    disableElement(exactNumInput, false)
})

function updateElementDisplay(element, display) {
    element.textContent = display
}

function disableElement(element, value) {
    element.disabled = value
}

function randomNumberInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1) + min)
}

