# AI Cyber Mentor Specification

## Overview

The **AI Cyber Mentor** provides ethical, Socratic cybersecurity mentoring across challenges and labs via server-side API route `POST /api/mentor`.

## Core Capabilities

1. **Progressive Hints**:
   - Level 1: Subtle Nudge
   - Level 2: Methodology & Protocol Standards
   - Level 3: Deep Structural Guidance
2. **Concept Explanation**: Theoretical root causes and threat mechanics.
3. **Lab Guidance**: Systematic HTTP workbench troubleshooting.
4. **Remediation Advice**: Secure code patterns and defensive checklists.
5. **Post-Solve Explanation**: Vulnerability debrief and historical CVE context.
6. **Next Topic Recommendation**: Personalized curriculum advice.

## Offline Socratic Fallback

If an external LLM key is unconfigured or a network timeout occurs, `AIMentorEngine` seamlessly switches to a deterministic Socratic Fallback Knowledge Base. The UI displays `🛡️ Socratic Offline Mode` so operatives always receive accurate, unblocked educational guidance.
