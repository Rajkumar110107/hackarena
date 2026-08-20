# Challenge Engine Specification

## Overview

The **Challenge Engine** powers HackArena's CTF and LeetCode-style cybersecurity problem set.

## Public vs. Server Challenge Model

To prevent client-side flag extraction via DevTools or source code inspection, challenges exist in two representations:

1. **Server Challenge (`ServerChallenge`)**: Contains secret verification fields (`flag`, `flagPattern`, `validationScript`).
2. **Public Challenge (`Challenge`)**: Safe client representation returned by `ChallengeEngine.toPublicChallenge()`.

```typescript
// Server-side secret stripping
public static toPublicChallenge(chal: ServerChallenge): Challenge {
  return {
    id: chal.id,
    title: chal.title,
    category: chal.category,
    difficulty: chal.difficulty,
    description: chal.description,
    objective: chal.objective,
    instructions: chal.instructions,
    hints: chal.hints,
    points: chal.points,
    // ... verification fields strictly omitted
  };
}
```

## Validation Pipeline (`POST /api/challenges/submit`)

1. Operative enters flag `HACKARENA{...}` in `ChallengeWorkspace.tsx`.
2. API route parses `challengeId`, `submission`, `userId`.
3. `ChallengeValidator.validateSubmission()` tests submission:
   - Case-insensitive or regex match against `serverChal.flag`.
   - First-time solve check via `ProgressEngine.recordSolve()`.
4. Returns result object:
   ```json
   {
     "success": true,
     "data": {
       "challengeId": "chal_web_jwt_none",
       "isValid": true,
       "correct": true,
       "message": "Flag verified! Challenge solved successfully.",
       "xpEarned": 150,
       "attempts": 1
     }
   }
   ```
