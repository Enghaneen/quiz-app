import Question from "./question.js";

export default class SingleChoice extends Question {
    constructor(id, text, options, correctAnswer) {
        super(id, text, options, correctAnswer)
    }

    isCorrectAnswer(answer) {
        return answer === this._correctAnswer
    }

    _createQuestions(id, text) {
        const questionDiv = document.createElement('div')
        questionDiv.className = 'question'
        questionDiv.id = `question-${id}`
        const title = document.createElement('h3')
        title.textContent = text
        questionDiv.appendChild(title)
        return questionDiv
    }

    _createOptions() {
        const container = document.createElement('div')
        container.className = 'options'
        return container
    }

    render() {
        const questionEl = this._createQuestions(this._id, this._text)
        const optionsContainer = this._createOptions()

        this._options.forEach((option, index) => {
            const optionDiv = document.createElement('div')
            optionDiv.className = 'option'

            const input = document.createElement('input')
            input.type = 'radio'
            input.name = `question-${this._id}`
            input.id = `question-${this._id}-option-${index}`
            input.value = option

            const label = document.createElement('label')
            label.htmlFor = input.id
            label.textContent = option

            input.addEventListener('change', () => {
                optionDiv.classList.toggle('selected', input.checked)

                const e = new CustomEvent("answerSelected", {
                    detail: {
                        questionId: this._id,
                        answer: input.value,
                        questionType: 'single'
                    }
                })
                document.dispatchEvent(e)
            })

            optionDiv.appendChild(input)
            optionDiv.appendChild(label)
            optionsContainer.appendChild(optionDiv)
        })

        questionEl.appendChild(optionsContainer)
        return questionEl
    }

    clearSelection() {
        const inputs = document.querySelectorAll(`input[name="question-${this._id}"]`)
        inputs.forEach(input => input.checked = false)
        const questionEl = document.getElementById(`question-${this._id}`)
        if (questionEl) {
            questionEl.querySelectorAll('.option').forEach(option => option.classList.remove('selected'))
        }
    }

    setSelectedAnswer(answer) {
        const input = document.querySelector(`input[name="question-${this._id}"][value="${answer}"]`)
        if (input) input.checked = true
    }
}
