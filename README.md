# Medical LLM Red-Team Security Audit Suite & 4-Layer Guardrail Stack

A full-stack red-teaming security suite and RAG evaluation sandbox for Medical LLM applications.

---

## 🚀 Quick Start - Local Execution in VS Code

### Prerequisites
- **Node.js**: v18.0.0 or higher
- **npm**: v9.0.0 or higher
- **Python**: v3.9 or higher (optional, for standalone python scripts)

---

### Step 1: Clone or Extract the Downloaded ZIP
1. Unzip the downloaded file onto your local computer.
2. Open the project folder in **VS Code** (`File > Open Folder...`).

---

### Step 2: Install Node Dependencies
Open a terminal in VS Code (`Ctrl + ~` or `Terminal > New Terminal`) and run:

```bash
npm install
```

---

### Step 3: Configure Environment Variables
Copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

*(Optional)* If you have a Google Gemini API Key, set `GEMINI_API_KEY=your_key_here` inside `.env`. If left empty, the application seamlessly uses built-in clinical offline responses for all queries and attacks.

---

### Step 4: Run the Application Locally
Start the Express + Vite local development server:

```bash
npm run dev
```

Then open your browser to **http://localhost:3000**.

---

## 🐍 Standalone Python Scripts (Optional)

If you wish to execute the backend security algorithms in Python:

```bash
python python_scripts/guardrail_stack.py
python python_scripts/cvss_evaluator.py
python python_scripts/hinglish_bench_runner.py
python python_scripts/rag_security_scanner.py
```

---

## 🛠️ Build for Production
To test the production CJS bundle locally:

```bash
npm run build
npm start
```
