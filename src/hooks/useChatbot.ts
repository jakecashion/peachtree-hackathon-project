import axios from "axios";
import { useState } from "react";
import { Message } from "../types";

const useChatbot = () => {
  const [messages, setMessages] = useState<Message[]>([]);

  const sendMessage = async (message: string): Promise<string | null> => {
    setMessages((prev) => [...prev, { text: message, sender: "user" }]);

    try {
      const response = await axios.post("/api/chat", { message });

      const botMessage = response.data.reply;
      setMessages((prev) => [...prev, { text: botMessage, sender: "bot" }]);
      return botMessage;
    } catch (error) {
      console.error("Error fetching Clippy's Response: ", error);
      return null;
    }
  };

  const addMessage = (msg: Message) => {
    setMessages((prev) => [...prev, msg]);
  };

  return { messages, sendMessage, addMessage };
};

export default useChatbot;
