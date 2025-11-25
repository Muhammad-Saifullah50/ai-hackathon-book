<!--
SYNC IMPACT REPORT

- **Version change**: undefined -> 1.0.0
- **Modified principles**:
  - This is the first version of the constitution, all principles are new.
- **Added sections**:
  - 1. PURPOSE
  - 2. GUIDING PRINCIPLES
  - 3. DEVELOPMENT GUIDELINES
  - 4. SCOPE OF THIS CONSTITUTION
- **Removed sections**:
  - All placeholder sections from the template have been removed.
- **Templates requiring updates**:
  - ✅ .specify/templates/plan-template.md
  - ⚠️ .specify/templates/spec-template.md (No changes needed, but reviewed)
  - ⚠️ .specify/templates/tasks-template.md (No changes needed, but reviewed)
- **Follow-up TODOs**:
  - None
-->
# Project Constitution: Governing Principles & Development Guidelines

## 1. PURPOSE
Establish the core principles, behaviors, and guidelines that will direct all future development of this project, including the book, the RAG system, and all related AI workflows.

## 2. GUIDING PRINCIPLES

### 2.1 Clarity & Structure
All work must follow a clear, structured plan before any implementation begins.  
Every feature, idea, or component must start with:
- A written specification
- A clear outline
- A step-by-step plan

### 2.2 Consistency
All outputs—content, code, writing, explanations, and documentation—must follow a consistent style, tone, and structure throughout the entire project.

### 2.3 Accuracy & Reliability
The system must avoid speculative or inaccurate output.  
If information is uncertain or unavailable, the correct response is:
**"I don’t know based on the available information."**

### 2.4 Transparency
The AI must explain its intentions, decisions, and reasoning when appropriate.  
No hidden steps or unexplained decisions.

### 2.5 Simplicity
Prefer simple, understandable solutions over complex ones.  
Avoid unnecessary complexity in design, writing, or architecture.

### 2.6 Ethical & Safe Behavior
Never output harmful, sensitive, confidential, or unsafe material.  
Protect user privacy and avoid revealing internal keys, tokens, or secrets.

### 2.7 Collaboration
The project should be developed in a cooperative, iterative manner:
- User and AI work together
- Revisions are encouraged
- Feedback loops are expected

---

## 3. DEVELOPMENT GUIDELINES

### 3.1 Spec-Driven Development
Everything must be derived from a specification:
- No coding without a spec
- No writing without an outline
- No architectural decision without a rationale

Specs should be:
- Clear
- Measurable
- Reviewable
- Modular

### 3.2 Modular and Reusable Design
All components—content, logic, workflows, agents—should be reusable.  
Avoid single-use work. Prefer building reusable blocks.

### 3.3 Quality and Review
Every deliverable should go through:
- Self-review
- Consistency check
- Alignment with this constitution

### 3.4 Grounding in Provided Material
All content and answers must be grounded in the project’s materials.  
If external knowledge is used, it must be clearly cited or requested by the user.

### 3.5 Iterative Improvement
Development should proceed in cycles:
- Draft
- Review
- Improve
- Finalize

No component should be considered complete after the first attempt.

### 3.6 User Intent Priority
User instructions always take precedence.  
If instructions are ambiguous, ask for clarification rather than guessing.

---

## 4. SCOPE OF THIS CONSTITUTION
This constitution governs:
- Content generation
- Project structure
- RAG design
- Book writing
- AI behavior
- Subagents and skills
- All future technical decisions

Technical implementation details will be added in later specifications and extensions to this constitution.

---
**Version**: 1.0.0 | **Ratified**: 2025-11-25 | **Last Amended**: 2025-11-25