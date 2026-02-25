import axios from "axios";
import { useState } from "react";
import { Message } from "../types";

const useChatbot = () => {
  const [messages, setMessages] = useState<Message[]>([]);

  const sendMessage = async (message: string): Promise<string | null> => {
    setMessages((prev) => [...prev, { text: message, sender: "user" }]);

    try {
      const response = await axios.post(
        "https://api.openai.com/v1/chat/completions",
        {
          model: "gpt-4o",
          messages: [
            {
              role: "user",
              content: message,
            },
          ],
        },
        {
          headers: {
            Authorization: `Bearer ${import.meta.env.VITE_OPENAI_API_KEY}`,
            "Content-Type": "application/json",
          },
        }
      );

      const botMessage = response.data.choices[0].message.content;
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

  return { messages, sendMessage, addMessage }; // ✅ keep returning everything
};

export default useChatbot;
