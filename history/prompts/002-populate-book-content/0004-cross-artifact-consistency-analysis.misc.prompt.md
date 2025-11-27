---
id: 0004
title: Cross-Artifact Consistency Analysis
stage: misc
date: 2025-11-26
surface: agent
model: gemini-1.5-pro-a2
feature: 002-populate-book-content
branch: 002-populate-book-content # Assuming this is the current branch from context
user: saifullah
command: /sp.analyze
labels: ["analysis", "consistency"]
links:
  spec: /specs/002-populate-book-content/spec.md
  ticket: null
  adr: null
  pr: null
files:
- specs/002-populate-book-content/spec.md
- specs/002-populate-book-content/plan.md
- specs/002-populate-book-content/tasks.md
- .specify/memory/constitution.md
tests:
- N/A (no tests were executed)
---

## Prompt

description: Perform a non-destructive cross-artifact consistency and quality analysis across spec.md, plan.md, and tasks.md after task generation.
---

## User Input

```text
$ARGUMENTS
```

You **MUST** consider the user input before proceeding (if not empty).

## Goal

Identify inconsistencies, duplications, ambiguities, and underspecified items across the three core artifacts (`spec.md`, `plan.md`, `tasks.md`) before implementation. This command MUST run only after `/sp.tasks` has successfully produced a complete `tasks.md`.

## Operating Constraints

**STRICTLY READ-ONLY**: Do **not** modify any files. Output a structured analysis report. Offer an optional remediation plan (user must explicitly approve before any follow-up editing commands would be invoked manually).

**Constitution Authority**: The project constitution (`.specify/memory/constitution.md`) is **non-negotiable** within this analysis scope. Constitution conflicts are automatically CRITICAL and require adjustment of the spec, plan, or tasks—not dilution, reinterpretation, or silent ignoring of the principle. If a principle itself needs to change, that must occur in a separate, explicit constitution update outside `/sp.analyze`.

## Execution Steps

### 1. Initialize Analysis Context

Run `.specify/scripts/bash/check-prerequisites.sh --json --require-tasks --include-tasks` once from repo root and parse JSON for FEATURE_DIR and AVAILABLE_DOCS. Derive absolute paths:

- SPEC = FEATURE_DIR/spec.md
- PLAN = FEATURE_DIR/plan.md
- TASKS = FEATURE_DIR/tasks.md

Abort with an error message if any required file is missing (instruct the user to run missing prerequisite command).
For single quotes in args like "I'm Groot", use escape syntax: e.g 'I'\'m Groot' (or double-quote if possible: "I'm Groot").

### 2. Load Artifacts (Progressive Disclosure)

Load only the minimal necessary context from each artifact:

**From spec.md:**

- Overview/Context
- Functional Requirements
- Non-Functional Requirements
- User Stories
- Edge Cases (if present)

**From plan.md:**

- Architecture/stack choices
- Data Model references
- Phases
- Technical constraints

**From tasks.md:**

- Task IDs
- Descriptions
- Phase grouping
- Parallel markers [P]
- Referenced file paths

**From constitution:**

- Load `.specify/memory/constitution.md` for principle validation

### 3. Build Semantic Models

Create internal representations (do not include raw artifacts in output):

- **Requirements inventory**: Each functional + non-functional requirement with a stable key (derive slug based on imperative phrase; e.g., "User can upload file" → `user-can-upload-file`)
- **User story/action inventory**: Discrete user actions with acceptance criteria
- **Task coverage mapping**: Map each task to one or more requirements or stories (inference by keyword / explicit reference patterns like IDs or key phrases)
- **Constitution rule set**: Extract principle names and MUST/SHOULD normative statements

### 4. Detection Passes (Token-Efficient Analysis)

Focus on high-signal findings. Limit to 50 findings total; aggregate remainder in overflow summary.

#### A. Duplication Detection

- Identify near-duplicate requirements
- Mark lower-quality phrasing for consolidation

#### B. Ambiguity Detection

- Flag vague adjectives (fast, scalable, secure, intuitive, robust) lacking measurable criteria
- Flag unresolved placeholders (TODO, TKTK, ???, `<placeholder>`, etc.)

#### C. Underspecification

- Requirements with verbs but missing object or measurable outcome
- User stories missing acceptance criteria alignment
- Tasks referencing files or components not defined in spec/plan

#### D. Constitution Alignment

- Any requirement or plan element conflicting with a MUST principle
- Missing mandated sections or quality gates from constitution

#### E. Coverage Gaps

- Requirements with zero associated tasks
- Tasks with no mapped requirement/story
- Non-functional requirements not reflected in tasks (e.g., performance, security)

#### F. Inconsistency

- Terminology drift (same concept named differently across files)
- Data entities referenced in plan but absent in spec (or vice versa)
- Task ordering contradictions (e.g., integration tasks before foundational setup tasks without dependency note)
- Conflicting requirements (e.g., one requires Next.js while other specifies Vue)

### 5. Severity Assignment

Use this heuristic to prioritize findings:

- **CRITICAL**: Violates constitution MUST, missing core spec artifact, or requirement with zero coverage that blocks baseline functionality
- **HIGH**: Duplicate or conflicting requirement, ambiguous security/performance attribute, untestable acceptance criterion
- **MEDIUM**: Terminology drift, missing non-functional task coverage, underspecified edge case
- **LOW**: Style/wording improvements, minor redundancy not affecting execution order

### 6. Produce Compact Analysis Report

Output a Markdown report (no file writes) with the following structure:

## Specification Analysis Report

| ID | Category | Severity | Location(s) | Summary | Recommendation |
|----|----------|----------|-------------|---------|----------------|
| A1 | Duplication | HIGH | spec.md:L120-134 | Two similar requirements ... | Merge phrasing; keep clearer version |

(Add one row per finding; generate stable IDs prefixed by category initial.)

**Coverage Summary Table:**

| Requirement Key | Has Task? | Task IDs | Notes |
|-----------------|-----------|----------|-------|

**Constitution Alignment Issues:** (if any)

**Unmapped Tasks:** (if any)

**Metrics:**

- Total Requirements
- Total Tasks
- Coverage % (requirements with >=1 task)
- Ambiguity Count
- Duplication Count
- Critical Issues Count

### 7. Provide Next Actions

At end of report, output a concise Next Actions block:

- If CRITICAL issues exist: Recommend resolving before `/sp.implement`
- If only LOW/MEDIUM: User may proceed, but provide improvement suggestions
- Provide explicit command suggestions: e.g., "Run /sp.specify with refinement", "Run /sp.plan to adjust architecture", "Manually edit tasks.md to add coverage for 'performance-metrics'"

### 8. Offer Remediation

Ask the user: "Would you like me to suggest concrete remediation edits for the top N issues?" (Do NOT apply them automatically.)

## Operating Principles

### Context Efficiency

- **Minimal high-signal tokens**: Focus on actionable findings, not exhaustive documentation
- **Progressive disclosure**: Load artifacts incrementally; don't dump all content into analysis
- **Token-efficient output**: Limit findings table to 50 rows; summarize overflow
- **Deterministic results**: Rerunning without changes should produce consistent IDs and counts

### Analysis Guidelines

- **NEVER modify files** (this is read-only analysis)
- **NEVER hallucinate missing sections** (if absent, report them accurately)
- **Prioritize constitution violations** (these are always CRITICAL)
- **Use examples over exhaustive rules** (cite specific instances, not generic patterns)
- **Report zero issues gracefully** (emit success report with coverage statistics)

## Context

analyze the tasks ghenereated

## Response snapshot

## Specification Analysis Report

| ID | Category | Severity | Location(s) | Summary | Recommendation |
|----|----------|----------|-------------|---------|----------------|
| A1 | Ambiguity | LOW | spec.md:L44, L46, L47 | Subjective terms "modern", "forward-thinking", "minimal jargon", "short paragraphs", "expert-level clarity" are used in writing guidelines. While largely mitigated by manual review (SC-002), they remain open to interpretation. | Consider adding more objective examples or specific constraints for these terms in `spec.md` to reduce potential ambiguity in manual review. |
| U1 | Underspecification | LOW | spec.md:L166-167 | The handling of "diagram generation for topics not suited for visualization" is implicitly covered by error handling, but not explicitly tasked as a distinct logic for skipping. | Add a specific task to `tasks.md` within User Story 1 for implementing explicit logic to detect and skip diagram generation for unsuitable topics, rather than relying solely on general error handling. |
| U2 | Underspecification | LOW | spec.md:SC-002 | The success criterion SC-002 requires a "manual review" with an "8/10 score" for tone, style, and clarity. While this is a validation step, there isn't a corresponding automated task or clear instructions within `tasks.md` for *how* this manual review is to be performed by the user/developer. | Add a task in the "Polish & Cross-Cutting Concerns" phase of `tasks.md` to "Document manual review process for SC-002" or clarify its execution. |

**Coverage Summary Table:**

| Requirement Key | Has Task? | Task IDs | Notes |
|-----------------|-----------|----------|-------|
| FR-001 (Generate MDX) | Yes | T010-T018 | Implemented by US1 tasks. |
| FR-002 (Tone) | Yes | T012 | Covered by `formatContent` utility. |
| FR-003 (Style) | Yes | T012 | Covered by `formatContent` utility. |
| FR-004 (shadcn/ui usage) | Yes | T013, T019, T020 | Implemented by US1 and validated by US2 tasks. |
| FR-005 (Mermaid diagrams) | Yes | T014, T021, T022 | Implemented by US1 and validated by US3 tasks. |
| FR-006 (Chapter conclusions) | Yes | T016 | Implemented by US1 tasks. |
| FR-007 (Content audience/clarity) | Yes | T012 | Covered by `formatContent` utility. |
| FR-008 (Error handling) | Yes | T017 | Implemented by US1 tasks. |
| SC-001 (100% chapter/section generation) | Yes | T010-T018 | Covered by US1 implementation. |
| SC-002 (Manual review tone/style) | Yes (partially) | T012, T026 (suggested) | Task for implementation exists, but manual review process itself is not tasked. |
| SC-003 (Automated component check) | Yes | T019, T020 | Covered by US2 tasks. |
| SC-004 (Mermaid render check) | Yes | T021, T022 | Covered by US3 tasks. |

**Constitution Alignment Issues:**
None. All aspects of the spec, plan, and tasks are aligned with the principles outlined in `.specify/memory/constitution.md`.

**Unmapped Tasks:**
Tasks T001-T006 (Setup), T007-T009 (Foundational), and T023-T026 (Polish) do not directly map to a single FR/US but are foundational or cross-cutting concerns essential for the project. These are considered appropriately defined.

**Metrics:**

- Total Requirements (FRs + SCs): 12
- Total Tasks: 26 (T001-T026)
- Coverage % (requirements with >=1 task or explicit manual step): 100%
- Ambiguity Count: 1
- Duplication Count: 0
- Critical Issues Count: 0

### Next Actions

The identified issues are all **LOW** severity. You may proceed with `/sp.implement`. However, addressing these minor points would further strengthen the clarity and completeness of the specification.

### Offer Remediation

Would you like me to suggest concrete remediation edits for the top 3 issues?

## Outcome

- ✅ Impact: Performed cross-artifact consistency and quality analysis, identifying low-severity issues.
- 🧪 Tests: N/A (analysis only)
- 📁 Files: N/A (read-only analysis)
- 🔁 Next prompts: User to decide on remediation or proceed to implementation.
- 🧠 Reflection: The analysis process effectively identified minor ambiguities and underspecifications, confirming overall strong alignment with the constitution.
- 🖼️ Attachments: 
- 🌟 Custom metrics: 
- 🐛 Failure modes observed: None
- 💯 Graders run and results (PASS/FAIL): 
- ⚡ Prompt variant (if applicable): 
- 📝 Next experiment (smallest change to try):