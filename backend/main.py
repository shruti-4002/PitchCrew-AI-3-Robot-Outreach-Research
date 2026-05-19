import os
import re
import traceback
from typing import List, TypedDict
from urllib.parse import urljoin, urlparse
import httpx
from bs4 import BeautifulSoup
from ddgs import DDGS
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from google import genai
from google.genai import types
from langgraph.graph import StateGraph, END
from dotenv import load_dotenv

load_dotenv()

app = FastAPI(title="PitchCrew AI - 3-Robot Outreach & Research Crew")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

api_key = os.getenv("GEMINI_API_KEY", "").strip()
client = genai.Client(api_key=api_key) if api_key else None

class PersonCard(BaseModel):
    name: str
    role: str
    team: str
    why_contact: str
    icebreaker: str

class MessageKit(BaseModel):
    recipient_name: str
    recipient_role: str
    email_subject: str
    email_body: str
    linkedin_message: str
    followup_day4: str
    followup_day7: str

class ObjectionReply(BaseModel):
    if_they_say: str
    smart_reply: str

class PitchCrewReport(BaseModel):
    company_name: str
    domain: str
    tagline: str
    what_they_do: str
    whats_new: List[str]
    how_you_can_help: List[str]
    people_to_contact: List[PersonCard]
    messages: List[MessageKit]
    objection_handlers: List[ObjectionReply]

class ResearchRequest(BaseModel):
    company_url: str
    your_offer: str = "I build smart AI assistants and workflow tools that save teams hours of manual work every week."
    goal_mode: str = "service"

def scrape_company_site(raw_url: str) -> str:
    if not raw_url.startswith(("http://", "https://")):
        raw_url = "https://" + raw_url.strip()

    parsed = urlparse(raw_url)
    base_url = f"{parsed.scheme}://{parsed.netloc}"
    headers = {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"}

    collected_chunks = []
    pages_to_try = [raw_url, urljoin(base_url, "/about")]

    try:
        with httpx.Client(timeout=8.0, follow_redirects=True, headers=headers, verify=False) as http:
            for page_url in pages_to_try:
                try:
                    res = http.get(page_url)
                    if res.status_code == 200 and "text/html" in res.headers.get("content-type", ""):
                        soup = BeautifulSoup(res.text, "html.parser")
                        for tag in soup(["script", "style", "noscript", "svg", "footer"]):
                            tag.decompose()
                        title = soup.title.string.strip() if soup.title and soup.title.string else ""
                        meta_desc = ""
                        meta = soup.find("meta", attrs={"name": "description"})
                        if meta and meta.get("content"):
                            meta_desc = meta["content"].strip()
                        text = re.sub(r"\s+", " ", soup.get_text(" ", strip=True))[:3500]
                        collected_chunks.append(
                            f"URL: {page_url}\nTitle: {title}\nMeta: {meta_desc}\nContent: {text}"
                        )
                except Exception:
                    continue
    except Exception as e:
        return f"Domain: {parsed.netloc} (Scrape skipped: {e})"

    return "\n\n---\n\n".join(collected_chunks) if collected_chunks else f"Domain: {parsed.netloc} (Using public web info)."

def search_web_intel(company_name: str, domain: str) -> str:
    queries = [
        f'"{company_name}" founder OR CEO OR CTO OR "VP Engineering" OR "Head of AI"',
        f'"{company_name}" OR "{domain}" product launch news engineering team',
    ]
    snippets = []
    try:
        with DDGS() as ddgs:
            for q in queries:
                results = list(ddgs.text(q, max_results=4))
                for r in results:
                    snippets.append(f"- {r.get('title', '')}: {r.get('body', '')}")
    except Exception as e:
        snippets.append(f"Search note: {str(e)}")

    return "\n".join(snippets) if snippets else "No extra search snippets found."

class CrewState(TypedDict):
    company_url: str
    your_offer: str
    goal_mode: str
    scraped_site: str
    web_intel: str
    research_notes: str
    final_report: dict

def robot_1_reader(state: CrewState):
    raw = state["company_url"].strip()
    if not raw.startswith(("http://", "https://")):
        raw = "https://" + raw
    domain = urlparse(raw).netloc.replace("www.", "")
    company_guess = domain.split(".")[0].capitalize()

    site_text = scrape_company_site(raw)
    web_text = search_web_intel(company_guess, domain)
    return {"scraped_site": site_text, "web_intel": web_text}

def robot_2_detective(state: CrewState):
    goal_context = (
        "The user wants to pitch their service/product to help this company."
        if state["goal_mode"] == "service"
        else "The user is an AI/Software Engineer reaching out to land an interview or role at this company."
    )
    prompt = f"""Read the website and public web info for {state['company_url']}.
Goal: {goal_context}
User's Pitch/Skills: "{state['your_offer']}"

Write a crystal-clear, easy-to-read summary using SIMPLE everyday English (NO heavy jargon like 'bottlenecks', 'synergy', 'ICP', 'paradigm', or 'leverage').
Include:
1. Company name & what they actually make/do in plain words.
2. 3 recent updates, new features, or exciting things happening at the company.
3. 3 simple ways the user can help them based on their pitch/skills.
4. 2 to 3 real leaders/decision-makers at this company (Founders, CTO, Engineering Head) with their exact names & roles.

Website Data:
{state['scraped_site'][:5000]}

Web Search Data:
{state['web_intel'][:3500]}"""

    resp = client.models.generate_content(
        model="gemini-2.5-flash",
        contents=prompt,
        config=types.GenerateContentConfig(temperature=0.15),
    )
    return {"research_notes": resp.text}

def robot_3_writer(state: CrewState):
    prompt = f"""Turn the research notes below into a friendly, clear outreach kit.
User's Pitch/Skills: {state['your_offer']}
Mode: {state['goal_mode']}

STRICT LANGUAGE RULES:
- Use super clear, natural, everyday English that anyone can understand immediately.
- Never use buzzwords like 'bottlenecks', 'synergy', 'leverage', 'unlock', or 'paradigm'.
- Cold emails must be under 100 words, warm, specific, and human.
- LinkedIn messages must be under 260 characters.
- Include a short Day-4 follow-up and Day-7 final follow-up for each person.
- Include 2 common replies/objections they might give and how the user should reply smartly.

Research Notes:
{state['research_notes']}"""

    resp = client.models.generate_content(
        model="gemini-2.5-flash",
        contents=prompt,
        config=types.GenerateContentConfig(
            system_instruction="You are a friendly, sharp communication coach who writes simple, high-reply messages without corporate buzzwords.",
            response_mime_type="application/json",
            response_schema=PitchCrewReport,
            temperature=0.25,
        ),
    )
    return {"final_report": PitchCrewReport.model_validate_json(resp.text).model_dump()}

workflow = StateGraph(CrewState)
workflow.add_node("reader_bot", robot_1_reader)
workflow.add_node("detective_bot", robot_2_detective)
workflow.add_node("writer_bot", robot_3_writer)
workflow.set_entry_point("reader_bot")
workflow.add_edge("reader_bot", "detective_bot")
workflow.add_edge("detective_bot", "writer_bot")
workflow.add_edge("writer_bot", END)
crew_graph = workflow.compile()

@app.get("/")
def health():
    return {"status": "PitchCrew AI 3-Robot Engine Ready", "api_key_loaded": bool(api_key)}

@app.post("/research", response_model=PitchCrewReport)
async def run_pitch_crew(req: ResearchRequest):
    if not client:
        raise HTTPException(status_code=500, detail="GEMINI_API_KEY is missing in backend/.env")
    if not req.company_url.strip():
        raise HTTPException(status_code=400, detail="Please enter a company website URL.")
    try:
        result = crew_graph.invoke({
            "company_url": req.company_url.strip(),
            "your_offer": req.your_offer.strip(),
            "goal_mode": req.goal_mode,
        })
        return result["final_report"]
    except Exception as e:
        traceback.print_exc()
        raise HTTPException(status_code=500, detail=f"{type(e).__name__}: {str(e)}")