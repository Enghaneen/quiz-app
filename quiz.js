export default class Quiz {
    constructor(storgeInstance) {
        this._storgeInstance = storgeInstance
        this._questions = []
        this._userAnswer = {}
        this._passingScore = 70
    }

    addQuestion(question) {
        this._questions.push(question)
    }

    setAnswer(questionId, answer) {
        this._userAnswer[questionId] = answer
        this._storgeInstance.save(this._userAnswer)
    }

    resetAnswers() {
        this._userAnswer = {}
        this._storgeInstance.clear()
        this._questions.forEach(question => question.clearSelection())
    }

    submit() {
        this._storgeInstance.clear()
        return this.calculateScore()
    }

    calculateScore() {
        let correctCount = 0
        this._questions.forEach(question => {
            const userAnswer = this._userAnswer[question._id]
            if (question.isCorrectAnswer(userAnswer)) correctCount++
        })
        const score = this._questions.length > 0 ? (correctCount / this._questions.length) * 100 : 0
        return { score, passed: score >= this._passingScore }
    }

    loadProgress() {
        const savedAnswers = this._storgeInstance.load()
        if (!savedAnswers) return
        Object.keys(savedAnswers).forEach(questionId => {
            const question = this._questions.find(q => q._id === parseInt(questionId))
            if (!question) return
            const answer = savedAnswers[questionId]
            question.setSelectedAnswer(answer)
        })
    }
}
