---
id: 0002
title: Plan Docusaurus Book Implementation
stage: plan
date: 2025-11-25
surface: agent
model: gemini
feature: 001-docusaurus-cs-ai-book
branch: 001-docusaurus-cs-ai-book
user: {{USER}}
command: /sp.plan
labels: [plan, docusaurus, book]
links:
  spec: specs/001-docusaurus-cs-ai-book/spec.md
  plan: specs/001-docusaurus-cs-ai-book/plan.md
  ticket: null
  adr: null
  pr: null
files:
  - specs/001-docusaurus-cs-ai-book/plan.md
  - specs/001-docusaurus-cs-ai-book/research.md
  - specs/001-docusaurus-cs-ai-book/data-model.md
  - specs/001-docusaurus-cs-ai-book/quickstart.md
tests:
  []
---

## Prompt

/sp.plan Project Plan: Docusaurus Book – “Computer Science Education in the Era of AI”

1. Project Type
   - A documentation-style online book built using Docusaurus 3.
   - Uses MDX for chapters.
   - Tailwind CSS and shadcn/ui must be integrated.
   - Automatically generated table of contents for each chapter is required.

2. Tech Stack
   - Docusaurus 3 (React 18)
   - MDX for book content
   - Tailwind CSS (fully configured with PostCSS)
   - shadcn/ui integrated into Docusaurus components
   - Algolia DocSearch (optional)
   - Mermaid.js for diagrams
   - Syntax highlighting for code blocks
   - GitHub Pages / Vercel / Netlify for hosting

3. Functional Requirements
   - A complete book titled “Computer Science Education in the Era of AI”
   - Chapters stored in /docs in structured folders
   - Every chapter must autogenerate its own table of contents
   - Sidebar navigation for all chapters
   - Light mode + Dark mode toggle
   - Search functionality
   - Versioning enabled for future editions
   - Custom components using shadcn/ui for:
        - Alerts
        - Callouts
        - Cards
   - Styling handled globally through Tailwind + custom.css

4. Directory Structure
   root/
   ├── docs/
   │   ├── intro.md
   │   ├── foundations/
   │   │   ├── intro.md
   │   │   ├── history.md
   │   │   ├── computing-basics.md
   │   ├── ai-influence/
   │   │   ├── intro.md
   │   │   ├── ai-transformations.md
   │   │   ├── job-skills.md
   │   │   ├── new-pedagogy.md
   │   ├── curriculum/
   │   │   ├── intro.md
   │   │   ├── course-design.md
   │   │   ├── ai-integrated-learning.md
   ├── src/
   │   ├── components/ (shadcn components)
   │   ├── css/
   │   │   └── custom.css
   ├── sidebars.js
   ├── docusaurus.config.js
   ├── tailwind.config.js
   └── package.json

5. Build & Integration Requirements
   - Tailwind CSS added with:
        • postcss.config.cjs
        • tailwind.config.js
        • applied to Docusaurus through custom CSS
   - shadcn/ui installed and configured inside /src/components
   - Support for MDX interactive components using shadcn UI
   - Mermaid.js enabled in config
   - TOC auto-enabled in frontmatter for each MDX file

6. Commands
   - Development: `npm run start`
   - Build: `npm run build`
   - Deploy: `npm run deploy`

7. Deliverables
   - Fully functional Docusaurus website
   - All chapters for the book scaffolded
   - Tailwind and shadcn integrated and working
   - Table of contents working on every page
   - The site ready for deployment

End of plan.

## Response snapshot

I have successfully created the implementation plan for the Docusaurus book. The plan is located at `specs/001-docusaurus-cs-ai-book/plan.md`. I have also generated the research, data model, and quickstart documents. The project is ready for the next phase.

## Outcome

- ✅ Impact: {{OUTCOME_IMPACT}}
- 🧪 Tests: {{TESTS_SUMMARY}}
- 📁 Files: {{FILES_SUMMARY}}
- 🔁 Next prompts: {{NEXT_PROMPTS}}
- 🧠 Reflection: {{REFLECTION_NOTE}}

## Evaluation notes (flywheel)

- Failure modes observed: {{FAILURE_MODES}}
- Graders run and results (PASS/FAIL): {{GRADER_RESULTS}}
- Prompt variant (if applicable): {{PROMPT_VARIANT_ID}}
- Next experiment (smallest change to try): {{NEXT_EXPERIMENT}}