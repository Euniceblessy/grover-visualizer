# 🔮 Quantum Search Visualizer (Grover's Algorithm)

This project demonstrates the difference between classical search and quantum search using Grover's Algorithm.

---

## 🚀 Overview

The system compares:

- Classical Linear Search → O(N)
- Quantum Search (Grover’s Algorithm) → O(√N)

It uses a Node.js backend and a Python-based quantum simulation built with Qiskit.

---

## ⚙️ Tech Stack

- Frontend: HTML, CSS, JavaScript
- Backend: Node.js (Express)
- Quantum Simulation: Qiskit (Python)

---

## 🧠 How It Works

1. Classical search checks elements sequentially
2. Quantum system:
   - Creates superposition
   - Applies oracle to mark target
   - Uses diffusion operator to amplify probability
   - Measures result

---

## 📊 Features

- Input size (N must be power of 2)
- Target-based search
- Classical vs Quantum comparison
- Quantum success probability
- Real quantum circuit implementation

---

## 🧪 Example

Input:
N = 8  
Target = 5  

Output:
- Classical Steps: 6
- Quantum Result: 5
- Success Probability: ~90%

---

## ▶️ How to Run

### Backend
```bash
cd backend
node server.js
