
import { useState } from "react";
import axios from "axios";

import {
  Bot,
  Sparkles,
  Send,
  Plus,
  Trash2,
  User,
  ShieldCheck,
  MessageCircle,
  ArrowUpRight
} from "lucide-react";

import "./Assistant.css";

// Backend API URL
const API_URL = "http://127.0.0.1:8000";

function Assistant() {

  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const suggestedQuestions = [
    "What is Melanocytic Nevi (NV)?",
    "Explain the 7 skin lesion classes",
    "How does AI skin analysis work?",
    "How can I protect my skin?",
  ];

  // SEND MESSAGE TO GEMINI AI
  const handleSend = async (text = input) => {

    const userText = text.trim();

    if (!userText || loading) return;

    const userMessage = {
      role: "user",
      text: userText
    };

    // Get previous conversation history
    const updatedMessages = [
      ...messages,
      userMessage
    ];

    setMessages(updatedMessages);
    setInput("");
    setLoading(true);

    try {

      // Prepare conversation history for FastAPI
      const history = messages.map((message) => ({
        role: message.role,
        text: message.text
      }));

      // Send request to Gemini backend
      const response = await axios.post(
        `${API_URL}/assistant/chat`,
        {
          message: userText,
          history: history
        },
        {
          headers: {
            "Content-Type": "application/json"
          },
          timeout: 90000
        }
      );

      // Get Gemini response
      const assistantMessage = {
        role: "assistant",
        text: response.data.reply
      };

      setMessages((previous) => [
        ...previous,
        assistantMessage
      ]);

    } catch (error) {

      console.error("Gemini Assistant Error:", error);

      let errorMessage =
        "Sorry! Something went wrong. Please try again.";

      if (error.response) {

        errorMessage =
          error.response.data.detail ||
          errorMessage;

      } else if (error.code === "ECONNABORTED") {

        errorMessage =
          "The AI response is taking too long. Please try again.";

      } else if (error.code === "ERR_NETWORK") {

        errorMessage =
          "Cannot connect to the server. Please make sure the backend is running.";

      }

      setMessages((previous) => [
        ...previous,
        {
          role: "assistant",
          text: errorMessage
        }
      ]);

    } finally {

      setLoading(false);

    }

  };


  // CLEAR CHAT
  const handleClear = () => {

    setMessages([]);
    setInput("");

  };


  return (

    <div className="assistant-page">

      {/* HEADER */}

      <div className="assistant-header">

        <div className="assistant-title">

          <div className="ai-logo">
            <Bot size={28} />
            <Sparkles className="ai-sparkle" size={15} />
          </div>

          <div>

            <span className="assistant-label">
              DERMASCAN AI
            </span>

            <h1>AI Assistant</h1>

            <p>
              Your intelligent skin health learning companion
            </p>

          </div>

        </div>

        <div className="assistant-online">
          <span></span>
          Gemini AI Connected
        </div>

      </div>


      {/* CHAT CONTAINER */}

      <div className="chat-container">

        {/* CHAT TOP BAR */}

        <div className="chat-topbar">

          <div className="chat-topbar-left">

            <div className="small-ai-icon">
              <Bot size={21} />
            </div>

            <div>
              <h3>DermaScan Assistant</h3>
              <p>Powered by Gemini AI</p>
            </div>

          </div>

          <button
            className="clear-chat-button"
            onClick={handleClear}
            disabled={loading}
          >
            <Trash2 size={17} />
            <span>Clear Chat</span>
          </button>

        </div>


        {/* CHAT MESSAGES */}

        <div className="chat-messages">

          {messages.length === 0 ? (

            <div className="welcome-chat">

              <div className="welcome-ai-icon">
                <Bot size={42} />
                <Sparkles size={20} />
              </div>

              <span className="welcome-badge">
                <Sparkles size={13} />
                AI SKIN HEALTH ASSISTANT
              </span>

              <h2>
                Hello! How can I <span>help you?</span>
              </h2>

              <p>
                Ask me about skin lesion categories, AI predictions,
                skin health education and general skin care guidance.
              </p>


              {/* SUGGESTED QUESTIONS */}

              <div className="suggested-section">

                <h4>
                  <MessageCircle size={16} />
                  Suggested Questions
                </h4>

                <div className="suggested-grid">

                  {suggestedQuestions.map((question, index) => (

                    <button
                      key={index}
                      className="suggested-question"
                      onClick={() => handleSend(question)}
                      disabled={loading}
                    >

                      <span>{question}</span>

                      <ArrowUpRight size={17} />

                    </button>

                  ))}

                </div>

              </div>

            </div>

          ) : (

            <div className="message-list">

              {messages.map((message, index) => (

                <div
                  key={index}
                  className={`message-row ${message.role}`}
                >

                  <div className="message-avatar">

                    {message.role === "assistant" ? (
                      <Bot size={19} />
                    ) : (
                      <User size={19} />
                    )}

                  </div>

                  <div className="message-content">

                    <span className="message-author">

                      {message.role === "assistant"
                        ? "DermaScan AI"
                        : "You"}

                    </span>

                    <div className="message-bubble">
                      {message.text}
                    </div>

                  </div>

                </div>

              ))}


              {/* TYPING INDICATOR */}

              {loading && (

                <div className="message-row assistant">

                  <div className="message-avatar">
                    <Bot size={19} />
                  </div>

                  <div className="typing-indicator">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>

                </div>

              )}

            </div>

          )}

        </div>


        {/* MESSAGE INPUT */}

        <div className="chat-input-section">

          <div className="chat-input-box">

            <button
              className="new-chat-button"
              onClick={handleClear}
              title="New conversation"
              disabled={loading}
            >
              <Plus size={21} />
            </button>

            <input
              type="text"
              placeholder="Ask anything about skin health..."
              value={input}
              disabled={loading}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {

                if (e.key === "Enter") {
                  handleSend();
                }

              }}
            />

            <button
              className="send-message-button"
              onClick={() => handleSend()}
              disabled={!input.trim() || loading}
            >
              <Send size={19} />
            </button>

          </div>

          <p className="input-hint">
            Press Enter to send your message
          </p>

        </div>

      </div>


      {/* DISCLAIMER */}

      <div className="assistant-disclaimer">

        <ShieldCheck size={20} />

        <div>

          <h4>Educational Support Only</h4>

          <p>
            This assistant provides general educational information.
            It does not diagnose medical conditions, prescribe medication
            or replace professional medical advice.
          </p>

        </div>

      </div>

    </div>

  );

}

export default Assistant;
