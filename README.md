# Live Demo: [https://pitchcrew-ecru.vercel.app](https://pitchcrew-ecru.vercel.app)
# 🤖 PitchCrew AI — 3-Robot Deep Research & Outreach Engine



**PitchCrew AI** is a full-stack multi-agent web application built with **LangGraph**, **FastAPI**, **Gemini 2.5 Flash**, and **React**. Given any company website URL and your pitch or job goal, three specialized AI agents collaborate in sequence to research the company, identify key decision-makers, and generate personalized cold emails, LinkedIn connection notes, and 7-day follow-up plans.

---

## ✨ Key Features

- **3-Agent Stateful Pipeline (LangGraph):**
  1. **Reader Bot:** Scrapes live company pages (`httpx` + `BeautifulSoup`) and gathers public web intelligence (`ddgs`).
  2. **Detective Bot:** Synthesizes core product details, recent company updates, actionable outreach angles, and key leadership contacts.
  3. **Writer Bot:** Generates structured, jargon-free cold emails, LinkedIn messages, Day 4 & Day 7 follow-ups, and objection-handling replies using Pydantic schemas.
- **Interactive Animated Relay UI:** Visualizes all three agents walking step-by-step across desks and passing data in real time.
- **Dual Outreach Modes:** Switch seamlessly between **Service Pitch** mode and **Job / Internship Outreach** mode.
- **Zero-Auth Friction:** Works out of the box with no LinkedIn login or paid enrichment API keys required, plus 1-click `.txt` kit export and local history.

---

## 🏗️ Architecture

```text
Company URL + Goal
        │
        ▼
┌─────────────────────┐
│  1. Reader Bot      │  ──► Live Website Scraper (HTTPX + BS4) & Web Search (DDGS)
└─────────┬───────────┘
          │
          ▼
┌─────────────────────┐
│  2. Detective Bot   │  ──► Gemini 2.5 Flash Company & Decision-Maker Synthesis
└─────────┬───────────┘
          │
          ▼
┌─────────────────────┐
│  3. Writer Bot      │  ──► Pydantic Structured Emails, LinkedIn DMs & Follow-Ups
└─────────────────────┘
