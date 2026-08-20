class Calculator {
    constructor() {
        this.currentOperand = 0
        this.previousOperand = ''
        this.operator = null
        this.shouldResetScreen = false
        this.isCalculating = false

        this.currentOperandElement = document.getElementById('currentOperand')
        this.previousOperandElement = document.getElementById('previousOperand')
        this.statusElement = document.getElementById('connectionStatus')

        this.initEventListeners()
        this.checkBackendConnection()

    }

    initEventListeners() {
        /**
         * - For NUmber Buttons
         */

        document.querySelectorAll('[data-number]').forEach(button => {
            button.addEventListener('click', () => this.appendNumber(button.dataset.number))
        })

        /**
         * - For Operator Buttons
         */

        document.querySelectorAll('[data-operator]').forEach(button => {
            button.addEventListener('click', () => this.chooseOperator(button.dataset.operator))
        })

        /**
         * - For Function Buttons
         */
        document.querySelector('[data-action="clear"]').addEventListener('click', () => this.clear())
        document.querySelector('[data-action="delete"]').addEventListener('click', () => this.delete())
        document.querySelector('[data-action="percent"]').addEventListener('click', () => this.percent())
        document.querySelector('[data-action="equals"]').addEventListener('click', () => this.evaluate())

        // Keyboard Support
        document.addEventListener('keydown', (e) => this.handleKeyboard(e))

    }

    async checkBackendConnection() {
        try{

            const response = await fetch('/api/health')

            if(response.ok){
                this.updateStatus(`Connected to Backend`, false)
            } else {
                this.updateStatus(`Backend Error`, true)
            }

        } catch(err) {
            this.updateStatus(`Backend Disconnected`, true)
        }
    }

    updateStatus(message, isError) {
        this.statusElement.textContent = message;
        this.statusElement.classList.toggle('error', isError)
    }

    appendNumber(number){
        if(this.isCalculating) return;

        if(this.shouldResetScreen) {
            this.currentOperand = ''
            this.shouldResetScreen = false
        }

        if(number === '.' && this.currentOperand.includes('.')) 
            return

        if(this.currentOperand === '0' && number !== '.') {
            this.currentOperand = number
        }
        else {
            this.currentOperand += number
        }

        this.updateDisplay()
    }

    chooseOperator(operator) {
        if(this.isCalculating)
            return

        if(this.operator !== null && !this.shouldResetScreen) {
            this.evaluate()
        }

        this.operator = operator
        this.previousOperand = `${this.currentOperand} ${this.getOperatorSymbol(operator)}`
        this.shouldResetScreen = true
        this.updateDisplay()
        this.updateOperatorButtons()
    }

    getOperatorSymbol(operator){
        const symbols= {
            '+': '+',
            '-': '−',
            '*': '×',
            '/': '÷',
            '%': '%',
            '^': '^',
        }

        return symbols[operator] || operator
    }

    updateOperatorButtons() {
        document.querySelectorAll('[data-operator]').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.operator === this.operator)
        })
    }


    async evaluate() {
        if(this.operator === null || this.shouldResetScreen || this.isCalculating)
            return

        this.isCalculating = true
        const num1 = parseFloat(this.previousOperand)
        const num2 = parseFloat(this.currentOperand)

        try {
            const response = await fetch('/api/calculate', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ num1, num2, operator: this.operator })
            })

            const data = await response.json();

            if(!response.ok){
                throw new Error(data.error || 'Calculation Failed')
            }

            this.currentOperand = this.formatResult(data.result)
            this.previousOperand = ''
            this.operator = null
            this.shouldResetScreen = true

            this.updateDisplay()
            this.updateOperatorButtons()
            this.updateStatus(`Connected To Backend`, false)

        }
        catch (err){
            this.currentOperand = "Error"
            this.updateStatus(` ${err.message}`, true)
            setTimeout(() => this.clear(), 1500)
        }
        finally {
            this.isCalculating = false
        }
    }

    formatResult(result) {
        // Handle very large or small numbers
        if(Math.abs(result) >= 1e10 || (Math.abs(result) < 1e-6 && result !== 0)) {
            return result.toExponential()
        }

        // Round to avoid floating point issue
        const rounded = Math.round(result * 1e10) / 1e10

        return rounded.toString()
    }

    clear() {
        this.currentOperand = '0'
        this.previousOperand = ''
        this.operator = null
        this.shouldResetScreen = false

        this.updateDisplay()
        this.updateOperatorButtons()
    }

    delete() {
        if(this.shouldResetScreen || this.isCalculating)
            return

        if(this.currentOperand.length === 1 || (this.currentOperand.length === 2 && this.currentOperand.startsWith('-'))) {
            this.currentOperand = '0'
        }
        else {
            this.currentOperand = this.previousOperand.slice(0, -1)
        }

        this.updateDisplay()
    }

    percent() {
        if(this.isCalculating)
            return

        const value = parseFloat(this.currentOperand)

        this.currentOperand = this.formatResult(value / 100)
        this.updateDisplay()
    }

    updateDisplay() {
        this.currentOperandElement.textContent = this.currentOperand
        this.previousOperandElement.textContent = this.previousOperand
    }

    // Now handeling keyboard events
    handleKeyboard(e) {
        if(this.isCalculating)
            return

        // Numbers and decimal
        if((e.key >= '0' && e.key <= '9') || e.key === '.') {
            this.appendNumber(e.key)
        }

        // operators
        else if (['+', '-', '*', '/', '%'].includes(e.key)) {
            e.preventDefault();
            this.chooseOperator(e.key)
        }

        // clear
        else if (e.key === 'Escape' || e.key === 'c' || e.key === 'C') {
            this.clear()
        }

        // Equals
        else if (e.key === '=' || e.key === 'Enter') {
            e.preventDefault()
            this.evaluate()
        }

        // Backspace
        else if(e.key === 'Backspace') {
            this.delete()
        }
    }
    
}

/**
 * Initialize calculator when DOM is ready
 */

document.addEventListener('DOMContentLoaded', () => {
    new Calculator()
})