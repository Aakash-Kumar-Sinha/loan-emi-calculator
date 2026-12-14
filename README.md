# Loan EMI Calculator 💰

A responsive Loan EMI Calculator built using React and JavaScript. This application helps users calculate their monthly loan installments, total interest payable, and total repayment based on loan amount, interest rate, and tenure.

## 🚀 Live Features

- Calculate monthly loan EMI.
- Enter loan amount in Indian Rupees (₹).
- Enter annual interest rate.
- Select loan tenure in years.
- Input validation with helpful error messages.
- Calculate total interest payable.
- Calculate total repayment amount.
- Visual principal and interest breakdown.
- Reset loan inputs.
- Responsive design for mobile and desktop.

## 🛠️ Technologies Used

- React.js
- JavaScript (ES6+)
- HTML5
- CSS3
- Vite

## 📂 Project Structure

```text
loan-emi-calculator/
│
├── public/
│
├── src/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/Aakash-Kumar-Sinha/loan-emi-calculator.git
```

### 2. Navigate to the project directory

```bash
cd loan-emi-calculator
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

### 5. Open in browser

Visit:

http://localhost:5173/

## 🧮 EMI Calculation Formula

EMI = [P × R × (1 + R)^N] / [(1 + R)^N - 1]

Where:

- P = Principal loan amount
- R = Monthly interest rate
- N = Total number of monthly installments

The application also handles zero-interest loans separately.

## 🧪 Input Validation

- Loan amount must be greater than zero.
- Annual interest rate must be between 0% and 100%.
- Loan tenure must be between 1 and 30 years.
- Invalid or empty inputs are handled with error messages.

## 📱 Responsive Design

The application is designed to work on desktop, tablet, and mobile screens.

## 👨‍💻 Author

Frontend Developer Candidate

## 📄 Disclaimer

This calculator provides estimated loan repayment figures for informational purposes only.