# WebSecLab Specification

## Overview

**WebSecLab** is HackArena's interactive security laboratory sandbox. It allows operatives to test real HTTP parameter manipulation and vulnerability mechanics in controlled environments.

## Visual Identity

WebSecLab features a distinct **Burnt Orange** (`#f97316`) professional research sub-identity to differentiate sandbox research from standard challenge solve terminals.

## HTTP Workbench & Simulation Engine

Each lab provides a live interactive HTTP Request/Response Workbench:
- **HTTP Methods**: `GET`, `POST`, `PUT`, `DELETE`
- **Endpoint URL**: Target endpoint (e.g. `/api/v1/users/profile`, `/api/v1/auth/login`)
- **Query & Body Editors**: Real-time parameter tweaking.
- **Authorization Header**: Bearer token manipulation.

## Step Validation (`POST /api/labs/validate`)

Each WebSecLab consists of sequential learning steps (`LabStep`).
1. Operative executes HTTP request in workbench (`LabSandbox.tsx`).
2. Server validates HTTP method, endpoint pattern, and payload rules.
3. On step completion, returns step result and unlocks the next lab step.
4. On final step completion, awards lab XP and updates user profile.
