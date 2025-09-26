import Quiz from "./quiz.js"
import Storge from "./storge.js"
import SingleChoice from "./singleChoice.js"
import MultipleChoice from "./multipleChoice.js"

const questionsContainer = document.getElementById('questions-container')
const submitButton = document.getElementById('submit-btn')
const resultContainer = document.getElementById('results-container')
const restartButton = document.getElementById('reset-btn')

const storgeInstance = new Storge('quizAnswers')
const quiz = new Quiz(storgeInstance)

// Listen for answer selections
document.addEventListener('answerSelected', (e) => {
    const { questionId, answer } = e.detail
    quiz.setAnswer(questionId, answer) 
})

// Load questions 
document.addEventListener('DOMContentLoaded', () => {
    setOfQuestions()
    renderQuestions()
    quiz.loadProgress() 
})

// Submit quiz
submitButton.addEventListener('click', () => {
    const { score, passed } = quiz.submit()

    // Show results
    document.getElementById('score-text').textContent = `Score: ${score}%`
    document.getElementById('pass-fail-text').textContent = passed ? "✅ Passed" : "❌ Failed"
    resultContainer.classList.remove('hidden')

    // Clear selections 
    quiz._questions.forEach(q => q.clearSelection())

    // Clear stored answers after submit
    quiz._userAnswer = {}
    storgeInstance.clear()
})

// Reset quiz manually
restartButton.addEventListener('click', () => {
    quiz.resetAnswers()
    resultContainer.classList.add('hidden')
})

// Render all questions
function renderQuestions() {
    questionsContainer.innerHTML = ''
    quiz._questions.forEach(question => {
        const el = question.render()
        questionsContainer.appendChild(el)
    })
}

// Add questions to the quiz
function setOfQuestions() {
    const questions = [
        new SingleChoice(1, "What is the capital of France?", ["Berlin", "Madrid", "Paris", "Rome"], "Paris"),
        new MultipleChoice(2, "Select the prime numbers:", ["2", "3", "4", "7"], ["2", "3", "7"]),
        new SingleChoice(3, "What is 2 + 3?", ["3", "4", "5", "6"], "5"),
        new MultipleChoice(4, "Select the colors in the rainbow:", ["Red", "Black", "Blue", "Green"], ["Red", "Blue", "Green"]),
        new SingleChoice(5, "What is the largest planet in our solar system?", ["Earth", "Mars", "Jupiter", "Saturn"], "Jupiter"),
        new MultipleChoice(6, "Select the programming languages:", ["HTML", "CSS", "PHP", "Python"], ["PHP", "Python"]),
        new SingleChoice(7, "What is the boiling point of water?", ["90°C", "100°C", "110°C", "120°C"], "100°C"),
        new MultipleChoice(8, "Select the continents:", ["Asia", "Europe", "Greenland", "Africa"], ["Asia", "Europe", "Africa"]),
        new SingleChoice(9, "What is the chemical symbol for gold?", ["Au", "Ag", "Fe", "Pb"], "Au"),
        new MultipleChoice(10, "Select the mammals:", ["Shark", "Dolphin", "Eagle", "Lion"], ["Dolphin", "Lion"])
    ]
    questions.forEach(question => quiz.addQuestion(question))
}