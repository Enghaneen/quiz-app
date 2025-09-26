export default class Storge {
    constructor(stogeKey) {
        this._stogeKey = stogeKey
    }

    save(data) {
        localStorage.setItem(this._stogeKey, JSON.stringify(data))
    }

    load() {
        const storedData = localStorage.getItem(this._stogeKey)
        return storedData ? JSON.parse(storedData) : null
    }

    clear() {
        localStorage.removeItem(this._stogeKey)
    }
}
