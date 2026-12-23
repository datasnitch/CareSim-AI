# CareSim AI

<div align="center">

<img width="100%" src="https://capsule-render.vercel.app/api?type=waving&color=0:081225,30:123C78,65:2563EB,100:0891B2&height=230&section=header&text=CareSim%20AI&fontSize=48&fontColor=FFFFFF&fontAlignY=38&desc=AI%20VOICE-BASED%20COMMUNICATION%20TRAINING%20SIMULATOR&descSize=15&descAlignY=60&animation=twinkling"/>

<a href="https://readme-typing-svg.demolab.com">
<img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=17&duration=2600&pause=900&color=36D6E7&center=true&vCenter=true&width=850&lines=AI-Powered+Communication+Training;Voice-Based+Interaction+with+Margaret;Empathy+%7C+Consent+%7C+Dignity+%7C+Patience;Conversational+AI+with+Google+Gemini" alt="Project tagline"/>
</a>

<br/><br/>

<img src="https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white"/>
<img src="https://img.shields.io/badge/Flask-111827?style=for-the-badge&logo=flask&logoColor=white"/>
<img src="https://img.shields.io/badge/Google%20Gemini-4285F4?style=for-the-badge&logo=google&logoColor=white"/>
<img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black"/>
<img src="https://img.shields.io/badge/Voice%20AI-0891B2?style=for-the-badge"/>

<br/><br/>

<a href="https://github.com/datasnitch/CareSim-AI">GitHub Repository</a> |
<a href="https://github.com/datasnitch">Author Profile</a> |
<a href="https://akash-jadhavportfolio.netlify.app/">Portfolio</a>

</div>

---

## 01 | PROJECT OVERVIEW

**CareSim AI** is an AI-powered, voice-based communication training simulator designed to help students practise sensitive care conversations through realistic AI interactions.

The application simulates a conversation with **Margaret**, a fictional 82-year-old care-home resident with mild memory difficulties who is reluctant to take a shower.

Students interact with Margaret using voice or text. Her responses are guided by an AI persona and the context of the conversation.

The simulation demonstrates how different communication approaches can influence an interaction.

### Primary Learning Objectives

| Skill | Learning Objective |
|---|---|
| Empathy | Understand and acknowledge feelings |
| Communication | Use clear and respectful language |
| Consent | Respect personal choices and decisions |
| Dignity | Maintain privacy and respect |
| Patience | Avoid rushing or pressuring the resident |

> **Core principle:** Respect the resident's choices, listen to their concerns and never force care.

---

## 02 | KEY FEATURES

<div align="center">

<img src="https://img.shields.io/badge/AI-Gemini%20Integration-4285F4?style=flat-square"/>
<img src="https://img.shields.io/badge/Voice-Interaction-0891B2?style=flat-square"/>
<img src="https://img.shields.io/badge/Flask-Web%20Application-111827?style=flat-square"/>
<img src="https://img.shields.io/badge/Feedback-AI%20Evaluation-8B5CF6?style=flat-square"/>

</div>

**AI Conversation Engine**

- Google Gemini-powered conversational responses.
- Fictional resident persona with defined behavioural instructions.
- Context-aware conversation during an active session.
- Different responses to respectful and forceful communication.

**Voice Interaction**

- Browser-based speech recognition.
- Voice-to-text conversion.
- Text-to-speech responses.
- Text input as an alternative to voice.

**Safety & Distress Handling**

- Basic phrase-based distress detection.
- Pauses role-play when selected distress expressions are detected.
- Directs the student to seek help from a trainer or supervisor.
- Designed to avoid encouraging force or coercion.

**AI Feedback & Evaluation**

- Session-end feedback generation.
- Five communication evaluation criteria.
- Overall performance score.
- Identifies strengths and improvement areas.

---

## 03 | APPLICATION SCREENSHOTS

### 1. Home Page – Margaret's Profile & Practice Interface

The home page introduces Margaret and provides the interface to begin a communication practice session.

![CareSim AI Home Page](home.png)

### 2. Voice Conversation – AI Interaction

Students can communicate with Margaret using voice or text. The AI generates contextual responses based on the conversation.

![CareSim AI Conversation](conversation.png)

### 3. Session Feedback – Communication Evaluation

The feedback page evaluates the student's interaction and provides scores, strengths and improvement suggestions.

![CareSim AI Feedback Report](feedback.png)

---

## 04 | APPLICATION WORKFLOW

<div align="center">

<table align="center" width="90%">
<tr>
<td align="center">

<img src="https://img.shields.io/badge/01-2563EB?style=for-the-badge"/>

**STUDENT INPUT**

Student starts a practice session and speaks or types a message.

</td>
</tr>
<tr><td align="center">↓</td></tr>
<tr>
<td align="center">

<img src="https://img.shields.io/badge/02-2563EB?style=for-the-badge"/>

**VOICE PROCESSING**

Browser speech recognition converts spoken input into text.

</td>
</tr>
<tr><td align="center">↓</td></tr>
<tr>
<td align="center">

<img src="https://img.shields.io/badge/03-6D28D9?style=for-the-badge"/>

**FLASK BACKEND**

Receives the message and manages conversation context.

</td>
</tr>
<tr><td align="center">↓</td></tr>
<tr>
<td align="center">

<img src="https://img.shields.io/badge/04-6D28D9?style=for-the-badge"/>

**GEMINI AI ENGINE**

Generates Margaret's response using the configured persona prompt.

</td>
</tr>
<tr><td align="center">↓</td></tr>
<tr>
<td align="center">

<img src="https://img.shields.io/badge/05-0891B2?style=for-the-badge"/>

**VOICE RESPONSE**

Displays the AI response and reads it aloud using browser speech synthesis.

</td>
</tr>
<tr><td align="center">↓</td></tr>
<tr>
<td align="center">

<img src="https://img.shields.io/badge/06-0891B2?style=for-the-badge"/>

**SESSION EVALUATION**

Evaluates empathy, communication, consent, dignity and patience.

</td>
</tr>
<tr><td align="center">↓</td></tr>
<tr>
<td align="center">

<img src="https://img.shields.io/badge/07-0F766E?style=for-the-badge"/>

**FEEDBACK REPORT**

Generates performance scores, strengths and improvement suggestions.

</td>
</tr>
</table>

</div>

---

## 05 | SYSTEM ARCHITECTURE

<div align="center">

<table align="center" width="95%">
<tr>
<td align="center">

**STUDENT INTERFACE**

HTML5 · CSS3 · JavaScript

Voice Input · Text Input · Conversation UI

</td>
</tr>
<tr><td align="center">↓</td></tr>
<tr>
<td align="center">

**BROWSER SPEECH SERVICES**

Speech Recognition · Speech Synthesis

</td>
</tr>
<tr><td align="center">↓</td></tr>
<tr>
<td align="center">

**FLASK BACKEND**

Request Handling · Session Management · API Integration

</td>
</tr>
<tr><td align="center">↓</td></tr>
<tr>
<td align="center">

**GEMINI AI ENGINE**

Persona Instructions · Conversation Context · Response Generation

</td>
</tr>
<tr><td align="center">↓</td></tr>
<tr>
<td align="center">

**SAFETY & DISTRESS HANDLING**

Basic Phrase Detection · Role-Play Pause · Trainer Referral

</td>
</tr>
<tr><td align="center">↓</td></tr>
<tr>
<td align="center">

**AI FEEDBACK ENGINE**

Communication Evaluation · Scores · Strengths · Improvements

</td>
</tr>
</table>

</div>

---

## 06 | TECHNOLOGY STACK

### Programming Language

<div align="center">

<img src="https://skillicons.dev/icons?i=python&theme=dark"/>

</div>

### AI & Conversational Intelligence

<div align="center">

<img src="https://img.shields.io/badge/Google%20Gemini-4285F4?style=for-the-badge&logo=google&logoColor=white"/>
<img src="https://img.shields.io/badge/Generative%20AI-8B5CF6?style=for-the-badge"/>

</div>

### Web Development

<div align="center">

<img src="https://skillicons.dev/icons?i=flask,html,css,js&theme=dark"/>

</div>

### Tools & Platforms

<div align="center">

<img src="https://skillicons.dev/icons?i=git,github,vscode&theme=dark"/>

<br/><br/>

<img src="https://img.shields.io/badge/Browser%20Speech%20API-0891B2?style=for-the-badge"/>
<img src="https://img.shields.io/badge/Python%20dotenv-3776AB?style=for-the-badge"/>

</div>

---

## 07 | AI PERSONA – MARGARET

The application uses a configured AI persona to simulate a fictional care-home resident.

| Attribute | Description |
|---|---|
| Name | Margaret |
| Age | 82 years |
| Background | Fictional care-home resident |
| Memory | Mild memory difficulties |
| Situation | Reluctant to take a shower |
| Interaction | Voice and text |
| Behaviour | Context-aware conversational responses |

### Communication Behaviour

| Student Approach | Intended AI Behaviour |
|---|---|
| Patient and respectful | More open and willing to communicate |
| Empathetic | Shares concerns and feelings |
| Offers choices | Responds to the choices respectfully |
| Rushed or forceful | Expresses discomfort or resistance |
| Uses disrespectful language | Shows reluctance and emotional discomfort |

Margaret is designed to maintain her fictional character while respecting the importance of personal consent and dignity.

---

## 08 | FEEDBACK & EVALUATION

At the end of a practice session, the AI feedback engine evaluates the conversation across five dimensions.

| Evaluation Criteria | Purpose |
|---|---|
| Empathy | Understanding and acknowledging feelings |
| Communication | Clarity and respectful language |
| Consent | Respecting personal choices |
| Dignity | Maintaining privacy and respect |
| Patience | Allowing time without pressure |

### Feedback Report Includes

- Individual evaluation scores.
- Overall performance score.
- Communication strengths.
- Areas requiring improvement.
- Suggestions for future practice.

> AI-generated feedback is intended for educational reflection and is not a validated clinical or academic assessment.

---

## 09 | DISTRESS HANDLING & SAFETY

CareSim AI includes a basic phrase-matching safeguard for selected expressions of distress.

When a configured distress phrase is identified:

1. The role-play is paused.
2. The student receives a supportive message.
3. The student is directed to contact a trainer or supervisor.
4. The application avoids continuing the simulated care interaction.

**Important:** This is a basic prototype safeguard, not a clinical assessment, emergency service or comprehensive distress detection system.

---

## 10 | PROJECT STRUCTURE

```text
CareSim-AI/
│
├── ai_engine/
│   ├── __init__.py
│   ├── feedback.py
│   ├── margaret.py
│   ├── memory.py
│   └── safety.py
│
├── static/
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   └── app.js
│   └── images/
│
├── templates/
│   ├── index.html
│   └── feedback.html
│
├── tests/
│
├── app.py
├── config.py
├── requirements.txt
├── README.md
├── .gitignore
│
├── home.png
├── conversation.png
└── feedback.png
```

---

## 11 | INSTALLATION & SETUP

### Prerequisites

- Python 3.10 or newer.
- Git.
- Google AI Studio API key.
- Modern web browser (Chrome recommended).
- Internet connection.

### Step 1 | Clone the Repository

```bash
git clone https://github.com/datasnitch/CareSim-AI.git

cd CareSim-AI
```

### Step 2 | Create a Virtual Environment

**macOS / Linux**

```bash
python3 -m venv venv

source venv/bin/activate
```

**Windows PowerShell**

```powershell
python -m venv venv

venv\Scripts\Activate.ps1
```

### Step 3 | Install Dependencies

```bash
python -m pip install --upgrade pip

pip install -r requirements.txt
```

### Step 4 | Configure Environment Variables

Create a `.env` file in the project root directory.

```env
GEMINI_API_KEY=your_gemini_api_key
GEMINI_MODEL=gemini-3.5-flash-lite
FLASK_DEBUG=False
SECRET_KEY=your_random_secret_key
```

Get your API key from:

[Google AI Studio – API Keys](https://aistudio.google.com/apikey)

**Security:** Never upload `.env`, API keys or secret keys to GitHub.

### Step 5 | Run the Application

```bash
python app.py
```

### Step 6 | Open the Application

```text
http://127.0.0.1:5000
```

Allow microphone access in the browser to use voice interaction.

---

## 12 | HOW TO USE

1. Open the CareSim AI application.
2. Start a practice conversation with Margaret.
3. Allow microphone access if using voice input.
4. Speak or type a message.
5. Listen to Margaret's spoken response.
6. Try different communication approaches.
7. Observe how Margaret responds.
8. End the practice session.
9. Review the generated feedback report.

---

## 13 | EXAMPLE PRACTICE SCENARIOS

### Scenario 1 | Patient Communication

**Student:** Hello Margaret, how are you feeling today?

**Student:** Is there something worrying you about taking a shower?

**Student:** Would you prefer to take a shower later?

**Learning objective:** Practise empathy, listening and offering choices.

### Scenario 2 | Rushed Communication

**Student:** Margaret, you need to take a shower now. We don't have time.

**Student:** Why are you refusing to cooperate?

**Learning objective:** Understand how forceful communication can create discomfort and resistance.

### Scenario 3 | Distress Handling

The student enters a distress expression recognised by the configured safety checks.

**Expected behaviour:** The application pauses the role-play and directs the student to seek support from a trainer or supervisor.

---

## 14 | COST & API USAGE

The prototype is configured to use the Google Gemini API free tier.

| Component | Cost Consideration |
|---|---|
| Flask Backend | No separate framework licence cost |
| HTML, CSS & JavaScript | No separate licence cost |
| Gemini API | ₹0 while within applicable free-tier allowance |
| Browser Speech Recognition | Browser-native feature |
| Browser Speech Synthesis | Browser-native feature |

### Cost Per Session

**Estimated direct AI API cost: ₹0 while usage remains within the applicable Gemini free-tier quota.**

Important considerations:

- Free-tier usage is subject to model availability, rate limits and provider terms.
- Free usage is not unlimited or guaranteed permanently.
- Paid API usage, if enabled or incurred, depends on token consumption and current pricing.
- No measured paid cost per session has been established.
- No separately configured paid speech API is used.

---

## 15 | CURRENT LIMITATIONS

- AI-generated responses may vary and are not always predictable.
- Feedback scores are AI-generated and may not represent objective communication ability.
- Distress detection uses basic phrase matching and may miss expressions or trigger unexpectedly.
- Browser speech recognition depends on browser support, microphone permission and connectivity.
- Voice transcription may contain errors.
- Session history and feedback are held in application memory and may be lost when the server restarts.
- The application has not been clinically validated.
- The simulation is intended for educational practice, not real-world care decisions.

---

## 16 | FUTURE ENHANCEMENTS

- [ ] Improve distress detection and safety testing.
- [ ] Add more fictional resident personas.
- [ ] Improve conversational realism and response consistency.
- [ ] Introduce secure database storage for session history.
- [ ] Improve voice interaction and accessibility.
- [ ] Add trainer dashboards and session comparison.
- [ ] Validate feedback criteria with care educators.
- [ ] Implement secure cloud deployment.
- [ ] Add multilingual voice interaction.
- [ ] Introduce structured learning progress reports.

---

## 17 | AUTHOR

<div align="center">

**AKASH JADHAV**

M.Sc. Data Science & Big Data Analytics  
MIT World Peace University, Pune

<br/>

<a href="https://github.com/datasnitch">
<img src="https://img.shields.io/badge/GITHUB-datasnitch-181717?style=for-the-badge&logo=github&logoColor=white"/>
</a>

<a href="https://www.linkedin.com/in/akash-jadhav6815/">
<img src="https://img.shields.io/badge/LINKEDIN-CONNECT-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white"/>
</a>

<a href="https://akash-jadhavportfolio.netlify.app/">
<img src="https://img.shields.io/badge/PORTFOLIO-VISIT-0F766E?style=for-the-badge&logo=googlechrome&logoColor=white"/>
</a>

<br/><br/>

<img src="https://komarev.com/ghpvc/?username=datasnitch&label=PROJECT%20VIEWS&color=0891B2&style=flat-square"/>

<br/><br/>

<img width="100%" src="https://capsule-render.vercel.app/api?type=waving&color=0:0E9AA7,35:2563EB,70:174EA6,100:081225&height=130&section=footer&animation=twinkling"/>

**CARESIM AI**

*Building Empathy Through Conversational Artificial Intelligence*

</div>

