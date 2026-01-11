const coinsDisplay = document.querySelector(".coins")
const betAmountInput = document.querySelector(".bet-amount")
const betLowBtn = document.querySelector(".bet-low-btn")
const betHighBtn = document.querySelector(".bet-high-btn")
const betExactNumBtn = document.querySelector(".bet-exact-num-btn")
const exactNumInput = document.querySelector(".exact-num-input")
const rollDiceBtn = document.querySelector(".roll-dice-btn")
const rolledNumResultDisplay = document.querySelector(".rolled-num-result")
const coinsResultDisplay = document.querySelector(".coins-result")

let Coins = 100
updateElementDisplay(coinsDisplay, "Coins: " + Coins)

let betAmount = 0
let betType = ""
let exactNumber = 0
let diceRoll = 0
let coinsWon = 0

rollDiceBtn.addEventListener("click", () => {
    betAmount = Number(betAmountInput.value)
    exactNumber = Number(exactNumInput.value)
    diceRoll = randomNumberInt(1, 6)

    if (betType === "Low") {
        if (diceRoll >= 1 && diceRoll <= 3) {
            console.log("Win")
            variableUpdater(coinsWon, )
            updateElementDisplay(coinsDisplay, "Coins: " + variableUpdater(Coins, Coins += betAmount))
        } else {
            console.log("Lose")
            updateElementDisplay(coinsDisplay, "Coins: " + variableUpdater(Coins, Coins -= betAmount))
        }
    } else if (betType === "High") {
        if (diceRoll >= 4 && diceRoll <= 6) {
            console.log("Win")
            updateElementDisplay(coinsDisplay, "Coins: " + variableUpdater(Coins, Coins += betAmount))
        } else {
            console.log("Lose")
            updateElementDisplay(coinsDisplay, "Coins: " + variableUpdater(Coins, Coins -= betAmount))
        }
    } else {
        if (exactNumber == diceRoll) {
            console.log("Win")
            updateElementDisplay(coinsDisplay, "Coins: " + variableUpdater(Coins, Coins += (betAmount * 6)))
        } else {
            console.log("Lose")
            updateElementDisplay(coinsDisplay, "Coins: " + variableUpdater(Coins, Coins -= betAmount))
        }
    }
        updateElementDisplay(rolledNumResultDisplay, `The rolled number is ${diceRoll}`)
        updateElementDisplay(coinsResultDisplay, `Won +${0} coins`)
        console.log(betAmount + ", " + betType + ", " + exactNumber + ", " + diceRoll)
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

function variableUpdater(variable, value) {
    return variable = value
}

function randomNumberInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1) + min)
}

