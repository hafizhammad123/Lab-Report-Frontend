import * as React from "react";
import {
  Box,
  Modal,
  Typography,
  TextField,
  IconButton,
  useMediaQuery
} from "@mui/material";
import SendIcon from "@mui/icons-material/Send";
import SmartToyIcon from "@mui/icons-material/SmartToy";
import CloseIcon from "@mui/icons-material/Close";
import { useTheme } from "@mui/material/styles";
import { useState } from "react";
import { BaseUrl } from "../../utils";

export default function AiModal({ open, setOpen, reportOCR }) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const handleClose = () =>{ 
    
    setOpen(false)
    setChat([])
};

  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    if (!message.trim()) return;

    const userMsg = message;

    // 1️⃣ Add USER message
    setChat(prev => [...prev, { type: "user", text: userMsg }]);
    setMessage("");
    setLoading(true);

    try {
      // 2️⃣ Call AI API
      const res = await fetch(`${BaseUrl}/ai/analyze`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          reportText: reportOCR,
          userMessage: userMsg
        })
      });

      const data = await res.json();

      // 3️⃣ Add AI response
      setChat(prev => [
        ...prev,
        { type: "ai", text: data.aiResponse }
      ]);
    } catch (error) {
      setChat(prev => [
        ...prev,
        { type: "ai", text: "⚠️ AI response failed. Please try again." }
      ]);
    } finally {
      setLoading(false);
    }

  };

  return (
    <Modal open={open} onClose={handleClose}>
      <Box
        sx={{
          position: "absolute",
          top: isMobile ? "auto" : "50%",
          bottom: isMobile ? 0 : "auto",
          left: "50%",
          transform: isMobile
            ? "translateX(-50%)"
            : "translate(-50%, -50%)",
          width: isMobile ? "100%" : "760px",
          height: isMobile ? "90vh" : "520px",
          bgcolor: "#fff",
          borderRadius: isMobile ? "20px 20px 0 0" : "20px",
          boxShadow: 24,
          display: "flex",
          flexDirection: "column",
          overflow: "hidden"
        }}
      >
        {/* 🔴 HEADER */}
        <Box
          sx={{
            background: "linear-gradient(135deg, #c31432, #240b36)",
            color: "#fff",
            px: 2,
            py: 1.5,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between"
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <SmartToyIcon />
            <Typography fontWeight="600">
              AI Report Assistant
            </Typography>
          </Box>

          <IconButton onClick={handleClose} sx={{ color: "#fff" }}>
            <CloseIcon />
          </IconButton>
        </Box>

        {/* 💬 CHAT BODY */}
        <Box
          sx={{
            flex: 1,
            p: 2,
            bgcolor: "#f7f7f7",
            overflowY: "auto"
          }}
        >
          {/* Default AI Greeting */}
          {chat.length === 0 && (
            <Box sx={{ display: "flex", mb: 2 }}>
              <Box
                sx={{
                  bgcolor: "#fdecea",
                  p: 1.5,
                  borderRadius: "14px",
                  maxWidth: "85%"
                }}
              >
                <Typography fontSize="14px">
                  Hello 👋 <br />
                  Main aapki lab report ko simple aur easy words me explain karta hoon.
                  Apna sawal poochiye.
                </Typography>
                <Typography fontSize="11px" color="gray" mt={0.5}>
                  AI Assistant
                </Typography>
              </Box>
            </Box>
          )}

          {/* Render Chat Messages */}
          {chat.map((msg, index) => (
            <Box
              key={index}
              sx={{
                display: "flex",
                justifyContent:
                  msg.type === "user" ? "flex-end" : "flex-start",
                mb: 2
              }}
            >
              <Box
                sx={{
                  bgcolor:
                    msg.type === "user" ? "#c31432" : "#fdecea",
                  color:
                    msg.type === "user" ? "#fff" : "#000",
                  p: 1.5,
                  borderRadius: "14px",
                  maxWidth: "85%"
                }}
              >
                <Typography fontSize="14px" whiteSpace="pre-line">
                  {msg.text}
                </Typography>
                <Typography fontSize="11px" color="gray" mt={0.5}>
                  {msg.type === "user" ? "You" : "AI Assistant"}
                </Typography>
              </Box>
            </Box>
          ))}

          {/* Loading indicator */}
          {loading && (
            <Typography fontSize="12px" color="gray">
              AI is typing...
            </Typography>
          )}
        </Box>

        {/* ✍ INPUT AREA */}
        <Box
          sx={{
            p: 1.5,
            borderTop: "1px solid #ddd",
            display: "flex",
            gap: 1,
            alignItems: "center",
            bgcolor: "#fff"
          }}
        >
          <TextField
            fullWidth
            size="small"
            placeholder="Ask about your report..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
          />
          <IconButton
            sx={{
              bgcolor: "#c31432",
              color: "#fff",
              "&:hover": { bgcolor: "#a1122a" }
            }}
            onClick={handleSend}
            disabled={loading}
          >
            <SendIcon />
          </IconButton>
        </Box>

        {/* ⚠️ DISCLAIMER */}
        <Box sx={{ px: 2, pb: 1 }}>
          <Typography fontSize="11px" color="gray" align="center">
            ⚠️ This AI provides informational guidance only.
            Please consult a doctor for medical decisions.
          </Typography>
        </Box>
      </Box>
    </Modal>
  );
}
