import express from 'express';
import cors from 'cors';
import OpenAI from "openai";
import dotenv from 'dotenv';
dotenv.config();

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

// Using mock data instead of fs
import { mockSessions, generateSessionTitle } from './mockData.js';

const app = express();
const PORT = 3004;

app.use(cors());
app.use(express.json());

// ------------------------------------------------------
//  GET ALL SESSIONS
// ------------------------------------------------------
app.get('/api/sessions', (req, res) => {
  const sessions = mockSessions.map(session => ({
    id: session.id,
    title: session.title,
    createdAt: session.createdAt
  }));
  res.json(sessions);
});

// ------------------------------------------------------
//  CREATE NEW CHAT
// ------------------------------------------------------
app.get('/api/new-chat', (req, res) => {
  const newSessionId = `session_${Date.now()}`;

  const newSession = {
    id: newSessionId,
    title: 'New Chat',
    createdAt: new Date().toISOString(),
    messages: []
  };

  mockSessions.push(newSession);

  res.json({ sessionId: newSessionId });
});

// ------------------------------------------------------
//  GET SPECIFIC SESSION
// ------------------------------------------------------
app.get('/api/session/:id', (req, res) => {
  const { id } = req.params;

  const session = mockSessions.find(s => s.id === id);

  if (!session) {
    return res.status(404).json({ error: 'Session not found' });
  }

  res.json(session);
});

// ------------------------------------------------------
//  SEND CHAT MESSAGE → GET AI RESPONSE
// ------------------------------------------------------
app.post("/api/chat/:sessionId", async (req, res) => {
  const { sessionId } = req.params;
  const { question } = req.body;

  if (!question || question.trim() === "") {
    return res.status(400).json({ error: "Question required" });
  }

  const session = mockSessions.find(s => s.id === sessionId);

  if (!session) {
    return res.status(404).json({ error: "Session not found" });
  }

  // push user message
  session.messages.push({
    id: `msg_${Date.now()}_user`,
    role: "user",
    content: question,
    timestamp: new Date().toISOString()
  });

  // --- CALL OPENAI ---
  let aiText = "";
  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: "You are a helpful assistant." },
        ...session.messages.map(m => ({ role: m.role, content: m.content }))
      ]
    });

    aiText = completion.choices[0].message.content || "No response";
  } catch (err) {
    console.log("OpenAI error → using fallback response");
    aiText = `You asked: ${question}`;
  }

  // mock table data for UI
  const tableData = {
    headers: ["Column A", "Column B"],
    rows: [
      ["Value 1", "Value 2"],
      ["Value 3", "Value 4"]
    ]
  };

  // push assistant message
  const assistantMsg = {
    id: `msg_${Date.now()}_assistant`,
    role: "assistant",
    content: aiText,
    timestamp: new Date().toISOString(),
    tableData
  };

  session.messages.push(assistantMsg);

  // Set session title based on first question
  if (session.title === "New Chat" && session.messages.length === 2) {
    session.title = generateSessionTitle(question);
  }

  res.json({
    message: assistantMsg,
    sessionTitle: session.title
  });
});

// ------------------------------------------------------
//  SAVE FEEDBACK
// ------------------------------------------------------
app.post('/api/feedback/:sessionId/:messageId', (req, res) => {
  const { sessionId, messageId } = req.params;
  const { feedback } = req.body;

  const session = mockSessions.find(s => s.id === sessionId);

  if (!session) {
    return res.status(404).json({ error: 'Session not found' });
  }

  const message = session.messages.find(m => m.id === messageId);

  if (!message) {
    return res.status(404).json({ error: 'Message not found' });
  }

  message.feedback = feedback;

  res.json({ success: true, feedback });
});

// ------------------------------------------------------
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
