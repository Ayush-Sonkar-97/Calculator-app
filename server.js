const express = require("express")
const cors = require("cors")
const path = require('path')

const app = express()
const PORT = process.env.PORT || 3000

/**
 *  - Middleware
 */
app.use(cors());
app.use(express.json())
app.use(express.static(path.join(__dirname, 'public')));

/**
 * - Calculate Operations
 *  -Perform ADD, SUB, MUL, DIV, MOD, ROOT
 */
function calculate(num1, num2, operator) {
    switch (operator) {
        case '+':
            return num1 + num2
        case '-':
            return num1 - num2
        case '*':
            return num1 * num2
        case '/':
            if (num2 === 0) {
                throw new Error("Cannot divide by Zero")
            }
            return num1 / num2
        case '%':
            return num1 % num2

        case '^':
            return Math.pow(num1, num2)
        default:
            throw new Error(`Unknown Operator: ${operator}`)
    }
}

/**
 * - Api endpoints for calculations
 * - POST /api/calculate
 */

app.post(`/api/calculate`, (req, res) => {
    const { num1, num2, operator } = req.body

    // Validation

    if (num1 === undefined || num2 === undefined || !operator) {
        return res.status(400).json({
            error: 'Missing required fields: num1, num2, operator'
        })
    }

    if (typeof num1 !== 'number' || typeof num2 !== 'number') {
        return res.status(400).json({
            error: "num1 and num2 must be numbers"
        })
    }

    try {

        const result = calculate(num1, num2, operator)
        res.json({ result })

    } catch (error) {
        res.status(400).json({
            error: error.message
        })
    }
})

/**
 * - Health Check Api
 * - /api/health
 */

app.get('/api/health', (req, res) => {
    res.json({
        status: 'ok',
        message: 'Calculator api is running'
    })
})

/**
 * front end serve
 */
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'))
})

app.listen(PORT, () => {
    console.log(`calculator server is running at http://localhost:${PORT}`)
})