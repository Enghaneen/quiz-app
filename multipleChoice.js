import Question from "./question.js"

export default class MultipleChoice extends Question {
    constructor(id, text, options, correctAnswer) {
        super(id, text, options, correctAnswer)
    }

    isCorrectAnswer(answers) {
        if (!Array.isArray(answers)) return false;
        return answers.length === this._correctAnswer.length &&
            answers.every(ans => this._correctAnswer.includes(ans))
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
            input.type = 'checkbox'
            input.name = `question-${this._id}`
            input.id = `question-${this._id}-option-${index}`
            input.value = option

            const label = document.createElement('label')
            label.htmlFor = input.id
            label.textContent = option

            input.addEventListener('change', () => {
                optionDiv.classList.toggle('selected', input.checked)

                const selectedAnswers = Array.from(document.querySelectorAll(`input[name="question-${this._id}"]:checked`))
                    .map(el => el.value)

                const e = new CustomEvent("answerSelected", {
                    detail: {
                        questionId: this._id,
                        answer: selectedAnswers,
                        questionType: 'multiple'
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

    setSelectedAnswer(answers) {
        if (!Array.isArray(answers)) return;
        answers.forEach(ans => {
            const input = document.querySelector(`input[name="question-${this._id}"][value="${ans}"]`)
            if (input) input.checked = true
        })
    }
}
