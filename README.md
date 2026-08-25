# Calculator Full-Stack App

A simple yet elegant full-stack calculator built with **Node.js**, **Express**, and vanilla **HTML/CSS/JavaScript**. The backend handles all calculations via a REST API, while the frontend provides a clean, responsive UI with keyboard support.

## ✨ Features

- **Full-Stack Architecture** — Frontend communicates with backend via REST API
- **Basic Operations** — Addition, Subtraction, Multiplication, Division
- **Advanced Operations** — Modulo (`%`), Exponentiation (`^`)
- **Keyboard Support** — Full keyboard navigation (numbers, operators, Enter, Escape, Backspace)
- **Real-time Connection Status** — Visual indicator for backend connectivity
- **Error Handling** — Division by zero protection, invalid input validation

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18+ installed
- **npm** (comes with Node.js)

### Installation

```bash
# Clone the repository
git clone https://github.com/Ayush-Sonkar-97/Calculator-app.git
cd calculator-fs

# Install dependencies
npm install
```

### Running the App

```bash
# Development mode (with auto-reload via nodemon)
npm run dev

# Production mode
npm start
```

The app will be available at **http://localhost:3000**

---

## 🛠 API Endpoints

### Health Check
```http
GET /api/health
```
**Response:**
```json
{
  "status": "ok",
  "message": "Calculator api is running"
}
```

### Calculate
```http
POST /api/calculate
Content-Type: application/json

{
  "num1": 10,
  "num2": 5,
  "operator": "+"
}
```

**Supported Operators:** `+`, `-`, `*`, `/`, `%`, `^`

**Success Response:**
```json
{
  "result": 15
}
```

**Error Responses:**
```json
// Missing fields
{ "error": "Missing required fields: num1, num2, operator" }

// Invalid types
{ "error": "num1 and num2 must be numbers" }

// Division by zero
{ "error": "Cannot divide by Zero" }

// Unknown operator
{ "error": "Unknown Operator: x" }
```

---

## ⌨️ Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `0-9` | Input numbers |
| `.` | Decimal point |
| `+`, `-`, `*`, `/`, `%` | Operators |
| `=` or `Enter` | Calculate result |
| `Escape`, `C`, `c` | Clear |
| `Backspace` | Delete last digit |

---

## 🧪 Tech Stack

| Layer | Technology |
|-------|------------|
| **Runtime** | Node.js |
| **Framework** | Express 5.x |
| **Middleware** | cors, express.json, express.static |
| **Frontend** | Vanilla HTML5, CSS3, ES6+ JavaScript |
| **Dev Tools** | nodemon |

---

## 📝 Development

### Available Scripts

```bash
npm start      # Start production server
npm run dev    # Start development server with hot reload
npm test       # Run tests (not implemented yet)
```

### Code Overview

**Backend (`server.js`):**
- Express server with CORS enabled
- Static file serving from `/public`
- `/api/calculate` — POST endpoint for calculations
- `/api/health` — GET endpoint for health checks
- Input validation & error handling

**Frontend (`public/app.js`):**
- `Calculator` class managing state & UI
- Event listeners for buttons & keyboard
- Async fetch to backend API
- Result formatting (scientific notation for large numbers)
- Connection status monitoring

**Styling (`public/styles.css`):**
- CSS Grid for button layout
- CSS custom properties for theming
- Smooth transitions & active states
- Focus-visible for accessibility
- Error state styling