let computerScore = 0
let humanScore = 0
let roundsPlayed = 0
const MAX_ROUNDS = 5

const resultText = document.getElementById("result")
const scoreText = document.getElementById("score")
const winnerText = document.getElementById("winner")

document.getElementById("rock").addEventListener("click", () => playRound("rock"))
document.getElementById("paper").addEventListener("click", () => playRound("paper"))
document.getElementById("scissors").addEventListener("click", () => playRound("scissors"))
document.getElementById("reset").addEventListener("click", resetGame)

function getComputerChoice() {
    const choices = ["rock", "paper", "scissors"]
    const index =Math.floor(Math.random() * choices.length)
    return choices[index]
}

function play(computer, human) {
    if (computer === human) {
        return "it's a tie"
    } else if (computer === "paper" && human !== "scissors") {
        computerScore += 1
        return "computer wins"
    } else if (computer === "scissors" && human !== "rock") {
        computerScore += 1
        return "computer wins"
    } else if (computer === "rock" && human !== "paper") {
        computerScore += 1
        return "computer wins"
    } else {
        humanScore += 1
        return "human wins"
    }
}

function playRound(humanChoice) {
    if (roundsPlayed >= MAX_ROUNDS) {
        return
    }

    const computerChoice = getComputerChoice()
    const result = play(computerChoice, humanChoice)

    roundsPlayed++

    resultText.textContent =
        `Round ${roundsPlayed} | You chose ${humanChoice} | computer chose ${computerChoice} | ${result}`

    scoreText.textContent =
        `You: ${humanScore} | Computer: ${computerScore}`

    if (roundsPlayed === MAX_ROUNDS) {
        endGame()

    }
}

function endGame() {
    let finalResult = ""

    if (humanScore > computerScore) {
        finalResult = "You win the game!"
    } else if (computerScore > humanScore) {
        finalResult = "Computer wins the game!"
    } else {
        finalResult = "We have a draw!"
    }

    winnerText.textContent += finalResult
}

function resetGame() {
    computerScore = 0
    humanScore = 0
    roundsPlayed = 0

    resultText.textContent = ""
    scoreText.textContent = ""
    winnerText.textContent = ""
}
