# 🧑‍💻 Collaborative Code Editor

A real-time collaborative code editor that allows multiple users to write, edit, and share code simultaneously. Ideal for pair programming, coding interviews, and team collaboration.

---

## 🚀 Features

* Real-time multi-user collaboration
* Syntax highlighting (multiple languages)
* Unique room-based sessions
* Live user presence
* Instant updates using Socket.IO
* Clean and responsive UI

---

## 🛠️ Tech Stack

**Frontend:**

* React.js
* Tailwind CSS
* CodeMirror / Monaco Editor

**Backend:**

* Node.js
* Express.js
* Socket.IO

**Database (Optional):**

* MongoDB / Firebase

---

## 📦 Installation

### 1. Clone Repository

```bash
git clone https://github.com/your-username/collaborative-code-editor.git
cd collaborative-code-editor
```

### 2. Install Dependencies

#### Frontend

```bash
cd client
npm install
```

#### Backend

```bash
cd server
npm install
```

---

## ▶️ Run Project

### Start Backend

```bash
cd server
npm run dev
```

### Start Frontend

```bash
cd client
npm run dev
```

---

## 🌐 Environment Variables

Create a `.env` file in the `server` folder:

```env
PORT=5000
```

---

## 🧩 How It Works

1. User creates or joins a room using a unique Room ID
2. WebSocket connection is established via Socket.IO
3. Code changes are broadcast to all users in the room
4. All participants see updates in real-time

---

## 📌 Future Improvements

* Code execution feature
* Authentication system
* File system support
* Video/audio calling

---

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature-name`)
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License.

---

## 🙌 Author

**Muhammad Basiq Khan**
GitHub: [https://github.com/khanbasiq16](https://github.com/khanbasiq16)
LinkedIn: [https://www.linkedin.com/in/muhammad-basiq-khan/](https://www.linkedin.com/in/muhammad-basiq-khan/)
