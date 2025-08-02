# Go Code Editor 

 ![Go Code Editor Screenshot](./images/goeditor.png)

---

A modern, full-stack web application for writing, compiling, and running Golang alias Go code directly in your browser. Built with React, Express, and Node.js.

## 🚀 Features

- Syntax-highlighted Go code editor (powered by Monaco/React)
- Real-time code compilation and output
- Error and runtime feedback
- Responsive, dynamic UI
- Secure backend code execution

## ✅ Why use Monaco ?

- It’s the same editor used in VS Code

#### Supports: 

- Syntax highlighting

- Error checking

- Autocompletion (some)

- Themes (dark/light)

- Language-specific behaviors (Go, in our case)

## 🖥️ Preview

![Go Code Editor UI](./images/goeditor.png)

---

## 🛠️ Getting Started

### Prerequisites
- Node.js (v16+) 
- go (download/install && add go\bin to sytem path )
### Installation

```bash
# Clone the repository
$ git clone https://github.com/joemrnice/go-code-editor.git
$ cd go-code-editor

# Install server dependencies
$ cd server && npm install

# Install client dependencies
$ cd ../web-client && npm install
```

### Running the Application

```bash
# Start the backend server
$ cd server && npm run dev

# In a new terminal, start the frontend
$ cd ../web-client && npm run dev
```

Visit [http://localhost:5173](http://localhost:5173) to use the editor.

---

## 📁 Project Structure

```
go-code-editor/
├── server/         # Express backend for go code execution
│   ├── app.js
│   ├── routes/
│   └── utils/
└── web-client/     # React frontend
    ├── src/
    └── public/
```

---

## 🤝 Contributing

Pull requests are welcome! For major changes, please open an issue first to discuss what you would like to change.

---

## 📄 License

[MIT](LICENSE)

---

<p align="center">
  <img src="https://go.dev/blog/go-brand/Go-Logo/PNG/Go-Logo_Blue.png"/>
</p>
