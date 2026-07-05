# Implementation Plan - Integrating Complete AdaptIQ Documentation Set

We will expand the AdaptIQ showcase website to serve as the definitive product and technical knowledge portal. It will incorporate the full PRD, TRD, App Flows, and AI pipelines described in the 4 documentation files.

## User Review Required

> [!IMPORTANT]
> The site's structural changes will include:
> 1. **Interactive Architecture Explorer**: Adding a system block tab system showing frontend, API, database sync, message queues, and hosting infrastructure.
> 2. **AI Module Interactive Flowcharts**: Creating interactive visual explainers for **Module 1 (Deep Knowledge Tracing LSTM)**, **Module 2 (LinUCB Contextual Bandit Recommendation)**, and **Module 3 (mT5 Bilingual Content Generator)**.
> 3. **Success Metrics & Pilot Dashboard**: Displaying the target Pilot Success Metrics in a gamified tracker.
> 4. **Enhanced Adaptive Quiz Widget**: Updating the math and science questions to map directly to specific NCERT concept nodes (Fractions, Photosynthesis, Mirror Reflection) and displaying the DKT output vector dynamically as users select answers.

## Proposed Changes

We will modify the core website components:
- `[MODIFY]` [index.html](file:///c:/Users/asus/Downloads/adaptiq/index.html) - Add new sections for Architecture Explorer, AI Models pipeline, Pilot Dashboard, and update the layout tags.
- `[MODIFY]` [style.css](file:///c:/Users/asus/Downloads/adaptiq/style.css) - Add styling for system block diagrams, interactive pipeline tabs, progress rings, and metrics cards.
- `[MODIFY]` [script.js](file:///c:/Users/asus/Downloads/adaptiq/script.js) - Extend quiz database with specific NCERT concept nodes, add DKT vector logging console, and implement interactive triggers for architecture and AI flow tabs.

---

### Component-Level Enhancements

#### 1. Interactive Technical Architecture Explorer (TRD Integration)
- Create a tabbed system showcasing:
  - **Frontend / PWA**: React Native 0.73, Expo, Service Workers.
  - **Backend API Gateway**: Python 3.11, FastAPI, WebSocket interfaces.
  - **Database & Sync**: Postgres 15, Redis cache, SQLite on-device sync via WorkManager (conflict-resolution last-write-wins rules).
  - **Ops & Orchestration**: Kubernetes (EKS/GKE), Docker, GitHub Actions, Prometheus + Grafana telemetry.

#### 2. Interactive AI Pipeline Flows (AI Assistant Design Integration)
- **Module 1: DKT Knowledge Tracing**: Show how student response sequence `(concept_id, correct/incorrect)` updates the LSTM hidden state to estimate concept mastery probabilities.
- **Module 2: LinUCB Contextual Bandit**: Display UCB rules (prerequisite checks at 60%, targeting Zone of Proximal Development 40-70%, and capping recommendations at 3 topics/day).
- **Module 3: mT5 Multilingual Generator**: Mock input parameter interface showing how fine-tuned mT5 outputs clean bilingual explanations and MCQs.

#### 3. Pilot Success Metrics Tracker (PRD Integration)
- Design a dashboard interface showing the target metrics for the 4-week pilot:
  - Daily Active Users (Target: 60%)
  - Avg Session Length (Target: 18 min/day)
  - Pre/Post Score Improvement (Target: +25%)
  - Teacher Dashboard Adoption (Target: 80%)
  - Week 4 Retention (Target: 50%)
- Add interactive toggle switches to view "Target" vs "Expected Pilot Baseline" stats.

#### 4. Concept-Mapped Adaptive Quiz (App Flow & AI Integration)
- Expand the quiz dataset in `script.js` to map to NCERT nodes:
  - `concept_fractions` (Math - Adding unlike fractions)
  - `concept_photosynthesis` (Science - Photosynthesis light reactions)
  - `concept_mirror_reflection` (Science - Flat plane mirrors focal lengths)
  - `concept_algebra` (Math - Linear equations solving)
  - `concept_brain_structure` (Science - Cerebellum motor controls)
- Output a live "DKT Interaction Vector" display showing `(concept_id, correct/incorrect)` stream logs.

---

## Verification Plan

### Automated/Local Tests
- Validate HTML/CSS compilation and responsiveness.
- Check JS consoles for model sequence errors or mapping gaps.

### Manual Verification
- Test that all tabs in the Architecture Explorer load active cards correctly.
- Verify the quiz adjusts question difficulty according to the DKT LSTM rules.
- Confirm the dark mode theme toggle is synced across the new components.
