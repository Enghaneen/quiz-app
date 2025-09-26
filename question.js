export default class Question {
    constructor(id, text, options, correctAnswer) {
        this._id = id
        this._text = text
        this._options = options
        this._correctAnswer = correctAnswer
    }

    clearSelection() {}
    render() {}
    isCorrectAnswer() {}
    setSelectedAnswer() {}
}
