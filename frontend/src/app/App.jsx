
import React, { useRef, useMemo, useState, useEffect } from "react";
import { Editor } from "@monaco-editor/react";
import { MonacoBinding } from "y-monaco";
import * as Y from "yjs";
import { SocketIOProvider } from "y-socket.io";
import { motion, AnimatePresence } from "framer-motion";
import { User, Code2, Users } from "lucide-react";
import "./App.css";
const App = () => {
  const editorRef = useRef(null);

  // 1. Username ko URL se nikaalte waqt handle karein
  const [username, setUsername] = useState(() => {
    const params = new URLSearchParams(window.location.search);
    return params.get("username") || ""; 
  });

  const [isJoined, setIsJoined] = useState(() => {
    const params = new URLSearchParams(window.location.search);
    return !!params.get("username"); 
  });

  const [users, setUsers] = useState([]);
  const ydoc = useMemo(() => new Y.Doc(), []);
  const yText = useMemo(() => ydoc.getText("monaco"), [ydoc]);

  const handleMount = (editor) => {
    editorRef.current = editor;

    const provider = new SocketIOProvider(
      "/",
      "monaco-room-1",
      ydoc,
      { autoConnect: true }
    );

    provider.awareness.setLocalStateField("user", {
      name: username,
      color: "#" + Math.floor(Math.random() * 16777215).toString(16),
    });

    provider.awareness.on("change", () => {
      const states = Array.from(provider.awareness.getStates().values());
      const usernames = states.map((state) => state.user?.name).filter(Boolean);
      setUsers(usernames);
    });

    new MonacoBinding(
      yText,
      editorRef.current.getModel(),
      new Set([editorRef.current]),
      provider.awareness
    );
  };

  const handleJoin = (e) => {
    e.preventDefault();
    if (username.trim()) {
      window.history.pushState({}, "", `?username=${encodeURIComponent(username)}`);
      setIsJoined(true);
    }
  };

  return (
    <main className="h-screen w-full bg-gray-950 flex flex-col md:flex-row gap-4 p-4 font-sans text-slate-200">
      {/* Username Modal */}
      <AnimatePresence>
        {!isJoined && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm"
          >
            {/* Modal Content */}
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              className="bg-gray-900 border border-gray-800 p-8 rounded-2xl shadow-2xl w-full max-w-md"
            >
              <div className="flex justify-center mb-6">
                <div className="p-4 bg-indigo-500/10 rounded-full">
                  <Code2 className="w-10 h-10 text-indigo-500" />
                </div>
              </div>
              <h2 className="text-2xl font-bold text-center mb-2">Welcome to CollabEdit</h2>
              <form onSubmit={handleJoin} className="space-y-4">
                <input
                  autoFocus
                  type="text"
                  placeholder="Your username..."
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500 transition-all text-white"
                />
                <button
                  type="submit"
                  className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-semibold py-3 rounded-xl transition-colors"
                >
                  Join Workspace
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Sidebar and Editor sections remain the same */}
      <aside className="w-1/4 h-full bg-gray-900 border border-gray-800 rounded-2xl p-6 flex flex-col gap-6 shadow-xl">
        <div className="flex items-center gap-3 border-b border-gray-800 pb-4">
          <Users className="w-5 h-5 text-indigo-400" />
          <h3 className="font-semibold text-lg">Active Users</h3>
          <span className="ml-auto bg-indigo-500/10 text-indigo-400 px-2 py-0.5 rounded text-xs font-bold">
            {users.length}
          </span>
        </div>
        <div className="flex-1 overflow-y-auto space-y-3">
          {users.map((user, idx) => (
            <div key={idx} className="flex items-center gap-3 bg-gray-800/50 p-3 rounded-xl border border-gray-700/50">
              <div className="w-8 h-8 rounded-full bg-indigo-500 flex items-center justify-center text-xs font-bold">
                {user.charAt(0).toUpperCase()}
              </div>
              <span className="text-sm">{user}</span>
            </div>
          ))}
        </div>
      </aside>

      <section className="w-3/4 h-full  bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden shadow-xl">
        {isJoined && (
          <Editor
            height="100%"
            defaultLanguage="javascript"
            defaultValue="// Start collaborating..."
            theme="vs-dark"
            onMount={handleMount}
            options={{
    padding: {
      top: 20,
      bottom: 20,
    },
    lineDecorationsWidth: 20, // Isse left side par thori space ban jati hai
  }}
          />
        )}
      </section>
    </main>
  );
};

export default App;