# 🤖 ATS Resume Agent

An agentic AI tool that tailors any resume to score **95+ on ATS systems** for a given job description. Built with the Anthropic Claude API and live web search — no backend required.

![Claude](https://img.shields.io/badge/Claude-Sonnet-7c6bff?logo=anthropic)
![Web Search](https://img.shields.io/badge/Web_Search-Live-00d4aa)
![LaTeX](https://img.shields.io/badge/Output-Overleaf_LaTeX-ff6b9d)
![License](https://img.shields.io/badge/License-MIT-lightgrey)

---

## 📸 Demo

> Upload resume → paste JD → get a tailored, ATS-optimized LaTeX resume in ~30 seconds.

---

## ✨ Features

- 🔍 **JD Parser** — extracts company, role, required/preferred skills, domain, and stack focus
- 🌐 **Live Company Research** — uses Claude's web search to find the company's real tech stack and engineering culture before tailoring
- 📊 **ATS Scoring** — estimates score before and after tailoring, targets 95+
- ✍️ **Intelligent Tailoring** — rewrites summary, adjusts job titles, reorders skills, selects best-fit projects, integrates keywords naturally
- 🔤 **Verb Audit** — ensures no action verb is used more than twice across the entire resume
- 📄 **Overleaf LaTeX Output** — complete compilable `.tex` file named after the company (`Resume_Google.tex`, `Resume_Stripe.tex`, etc.)
- 🔒 **No backend** — runs entirely in the browser; API key stored locally only

---

## 🏗️ Architecture

```
User uploads resume (.txt / .tex)
User pastes job description
        │
        ▼
  Step 1: Parse JD
  Extract company, role, skills, domain, stack focus
        │
        ▼
  Step 2: Company Research  ──▶  Claude Web Search (live)
  Real tech stack, engineering culture, products
        │
        ▼
  Step 3: ATS Baseline Score
  Estimate score before tailoring
        │
        ▼
  Step 4: Tailor Resume
  Rewrite summary · adjust titles · integrate keywords
  reorder skills · select projects · verb audit
        │
        ▼
  Step 5: Verify
  Confirm all required keywords present
        │
        ▼
  Step 6: LaTeX Output
  Complete Overleaf .tex file  →  Resume_CompanyName.tex
```

---

## 🚀 Usage

### Option A — Open directly in browser (simplest)

1. Clone or download this repo
2. Open `index.html` in Chrome or Firefox
3. Enter your [Anthropic API key](https://console.anthropic.com) in the Setup box
4. Upload your resume (`.txt` or `.tex`)
5. Paste the job description
6. Click **Run ATS Agent**
7. Download the `.tex` file and compile on [Overleaf](https://overleaf.com)

> No install, no server, no dependencies. Just open the file.

### Option B — Serve locally

```bash
# Python
python -m http.server 8080

# Node
npx serve .
```

Then open `http://localhost:8080`

---

## 🔑 API Key

You need an Anthropic API key:

1. Go to [console.anthropic.com](https://console.anthropic.com)
2. Create an account → API Keys → Create Key
3. Paste it into the Setup box in the app

**Cost per run:** ~$0.03–0.05 (3–5 cents). A $5 credit covers ~100 resume tailoring runs.

Your key is stored in `localStorage` — it never leaves your browser except for direct calls to the Anthropic API.

---

## 📄 Resume Format

Upload your resume as:
- **`.txt`** — plain text, one section per block
- **`.tex`** — LaTeX source (recommended — output is ready to compile as-is)

The agent reads your resume, understands your experience, and rewrites it targeting the specific JD — it does not fabricate experience or skills.

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| AI Model | Claude Sonnet (Anthropic) |
| Company Research | Claude Web Search tool |
| Frontend | Vanilla HTML/CSS/JS — zero dependencies |
| Resume Output | LaTeX (Overleaf-compatible) |
| Storage | Browser localStorage (API key only) |

---

## 📁 Project Structure

```
ats-resume-agent/
└── index.html    ← entire application (single file)
```

---

## ⚙️ Tailoring Rules Applied

Every run applies these rules automatically:

- **Summary** rewritten as 2–3 line prose — opens with years of experience + top 3 JD skills + mirrors exact JD title
- **Job titles** adjusted to match JD where reasonable — company names and dates never changed
- **Keywords** from required and preferred skills woven naturally into bullets — never dumped
- **Skills section** reordered so most JD-relevant tools appear first
- **Projects** selected by JD stack match and metric strength
- **Action verbs** audited — no verb used more than twice across the full resume
- **Location** matched to JD (kept as-is for Remote roles)
- **1 page** strictly enforced

---

## 📄 License

MIT License — see [LICENSE](LICENSE) for details.
