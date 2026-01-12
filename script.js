const coinsDisplay = document.querySelector(".coins")
const betAmountInput = document.querySelector(".bet-amount")
const betAmountErrorDisplay = document.querySelector(".bet-amount-error")
const betLowBtn = document.querySelector(".bet-low-btn")
const betHighBtn = document.querySelector(".bet-high-btn")
const betExactNumBtn = document.querySelector(".bet-exact-num-btn")
const betTypeErrorDisplay = document.querySelector(".bet-type-error")
const exactNumInput = document.querySelector(".exact-num-input")
const exactNumErrorDisplay = document.querySelector(".exact-num-error")
const rollDiceBtn = document.querySelector(".roll-dice-btn")
const rolledNumResultDisplay = document.querySelector(".rolled-num-result")
const coinsResultDisplay = document.querySelector(".coins-result")

let coins = 100
updateElements([
    { element: coinsDisplay, property: "textContent", value: `Coins: ${coins}` },
])

let betAmount = 0
let betType = ""
let exactNumber = 0
let diceRoll = 0
let coinsWon = 0

rollDiceBtn.addEventListener("click", () => {
    updateElements([
        { element: betAmountErrorDisplay, property: "textContent", value: `` },
        { element: betTypeErrorDisplay, property: "textContent", value: `` },
        { element: exactNumErrorDisplay, property: "textContent", value: `` }
    ])

    if (betAmountInput.value === "") {
        updateElements([
            { element: betAmountErrorDisplay, property: "textContent", value: `Input bet amount` },
        ])
        return
    } else if (betType === "") {
        updateElements([
            { element: betTypeErrorDisplay, property: "textContent", value: `Chose at least one bet type` },
        ])
        return
    } else if (betType === "Exact Num") {
        if (exactNumInput.value === "") {
            updateElements([
                { element: exactNumErrorDisplay, property: "textContent", value: `Input exact num` },
            ])
            return
        }
    }

    betAmount = Number(betAmountInput.value)
    exactNumber = Number(exactNumInput.value)

    diceRoll = randomNumberInt(1, 6)

    coins -= betAmount
    updateElements([
        { element: coinsDisplay, property: "textContent", value: `Coins: ${coins}` },
    ])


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

    updateElements([
        { element: coinsDisplay, property: "textContent", value: `Coins: ${coins}` },
    ])

    updateElements([
        { element: rolledNumResultDisplay, property: "textContent", value: `The rolled number is ${diceRoll}` },
    ])

    if (coinsWon == 0) {
        updateElements([
            { element: coinsResultDisplay, property: "textContent", value: `Lost -${betAmount} coins` },
        ])
    } else {
        updateElements([
            { element: coinsResultDisplay, property: "textContent", value: `Won +${betAmount} coins` },
        ])
    }

    console.log(`${betAmount}, ${betType}, ${exactNumber}, ${diceRoll}, ${coinsWon}`)
    coinsWon = 0
})

betLowBtn.addEventListener("click", () => {
    betType = "Low"
    updateElements([
        { element: exactNumInput, property: "disabled", value: true },
    ])
})

betHighBtn.addEventListener("click", () => {
    betType = "High"
    updateElements([
        { element: exactNumInput, property: "disabled", value: true },
    ])
})

betExactNumBtn.addEventListener("click", () => {
    betType = "Exact Num"
    updateElements([
        { element: exactNumInput, property: "disabled", value: false },
    ])
})

function updateElements(updates) {
    updates.forEach(update => {
        const { element, property, value } = update
        element[property] = value
    })
}

function disableElement(element, value) {
    element.disabled = value
}

function randomNumberInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1) + min)
}
