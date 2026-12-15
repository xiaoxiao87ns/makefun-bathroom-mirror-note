# Candidate lines

Gate for every candidate: one line, 1-140 characters, non-blank, readable at a glance on a bathroom mirror.

## 1. Generic cheerleader (v1, rejected)

> Good morning! You are amazing, strong, and loved. Smile, brush your teeth, and have a wonderful day!

Warm, but it reads like a printed poster, not a note a real partner, parent, or housemate would stick up. No specific voice, no joke on first read.

## 2. Morning-after list (v2, rejected)

> Morning! Hair wild, teeth fuzzy, coffee on — you're still gorgeous. Go be wonderful today.

More specific and domestic, but the ending ("Go be wonderful today") is template encouragement. The humor is in the list, not in a point of view.

## 3. Toothpaste-cap villain (rejected)

> You look great. Now please put the cap back on the toothpaste — this is your villain origin story.

Funny and very plausible as a housemate note, but it leans scolding. The mirror setting is implied rather than used, and the warmth arrives late.

## 4. Towel negotiation (rejected)

> Day 3: the mirror says hi, the floor towel says please. Love you, mean it.

Specific domestic detail and a real voice, but "Day 3" needs backstory the reader does not have on first glance, and the joke is quieter than the winner's.

## 5. Reflection argument, no kindness beat (rejected)

> You look great for someone who just argued with their own reflection. Coffee first, world second.

Strong first-read joke and it uses the mirror directly. Cut because it ends on the tease alone — a real note left by someone who cares usually adds one small act of care.

## 6. Winner (v3, shipped)

> Morning, gorgeous. Looks like you lost an argument with the mirror. Coffee first — I made extra.

96 characters. Why it wins:

- **Real-person plausibility:** It sounds like a partner who got up first, made coffee, and left a teasing note where the other person cannot miss it.
- **Funny on first read:** "lost an argument with the mirror" is a dry, visual joke that lands instantly, with no meanness — the target is bedhead, not the person.
- **Warm/human:** "I made extra" turns the tease into care in three words. The note does something kind, not just says something nice.
- **Specific voice:** "Morning, gorgeous" plus the coffee detail is one person's way of talking, not a generic affirmation template.
- **One-glance readability:** Short sentences, one idea per beat, and the mirror itself is the subject of the joke.

## Fix note (2026-12-16)

Grader rejected `run_completes` (exit 1): `main.ts` wrote `output/` next to the script (`/bot/output`, read-only in the grader sandbox). Output path changed to `process.env.MAKEFUN_OUTPUT_DIR || path.join(process.cwd(), "output")` — in the grader (cwd=/, `MAKEFUN_OUTPUT_DIR=/output`) this writes `/output/entry.txt`; locally it writes repo `output/entry.txt`. NOTE text and gate asserts unchanged (96 chars, single line); verified with `node main.ts` in three steps (local, env override, cwd fallback).
