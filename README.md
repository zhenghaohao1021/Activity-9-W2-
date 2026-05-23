# Project 02 — Quote of the Day

> **🛠️ Stack for this lesson** — Vanilla JavaScript (ES2022) / browser DOM + LottieFiles · run via Live Server or open `index.html`.
> 📥 Template: [/learn/w2/template/project-02-quote-of-the-day](/learn/w2/template/project-02-quote-of-the-day)

A small inspirational page that pairs a quote with a Lottie animation. The HTML, CSS, and the text-update phase are wired — when you open the page you see a working quote. Your job is to choose your own quote + animation and wire the animation's `src` attribute via JavaScript so it loads and plays.

**Time:** ~25 minutes · **Concept:** Concept 09 (DOM) + Concept 08 (objects)

---

## Before You Start

Pick two assets:

- A **quote** — write your own, or grab one from [BrainyQuote.com](https://www.brainyquote.com/). Note the author.
- A **Lottie animation** — search [LottieFiles.com](https://lottiefiles.com/) for something thematic ("star", "heart", "sunrise"). Click "Use this animation in HTML" and copy the `.json` URL.

## What You'll Build

| # | TODO | What it teaches |
|---|------|------|
| 1 | (Already wired) `getElementById('quote').textContent = ...` updates the quote text | DOM text manipulation |
| 2 | Replace the placeholder quote text with your own (string + author, mind escape characters for nested quotes) | String literals |
| 3 | Use `setAttribute('src', <lottie-url>)` on the `lottie-player` element so your animation loads and plays | Attribute manipulation |

## Run It

Open `index.html` directly, or use Live Server. The Lottie player needs network access — make sure the `.json` URL is reachable from your browser. Open DevTools (F12) → Network to confirm the file loads.

## Verify

- [ ] The page shows your chosen quote with author attribution.
- [ ] Your Lottie animation loads and plays in a loop.
- [ ] No 404s in the Network tab; no red errors in the Console.
- [ ] The page still looks polished on a phone-sized viewport.

## Stretch

- Hold an array of 3-5 `{ quote, author, lottieUrl }` objects and a button that picks a random one on each click.
- Detect the user's local time and pick a "morning" quote vs "evening" quote.
- Replace the inline `setAttribute` call with a `setQuote(quoteObj)` function that updates both text and animation in one call.

## 🗒️ Design-Choice Journal (required)

> **📓 Where this lives now:** open your lesson note for this activity.
> Click **Take Notes** at the top of the lesson page if you don't already have a note —
> it creates one titled `<Lesson title> — <COURSE>` with a scaffold pre-filled from
> the lesson headings. Add an H2 section titled **`Design-Choice Journal`** to that note and put
> your work there. The note persists across devices and is queryable by the AI Tutor.
>
> 💡 **Tip:** open the AI Tutor while viewing your note and ask
> *"help me draft my Design-Choice Journal entry for [decision]"*. The Tutor will append a draft to your note;
> you can drag it into the **Design-Choice Journal** section if it lands elsewhere.

**Prompts to answer in your note:**

For each entry, write 80–150 words covering:
- **Context:** what were you trying to do?
- **Alternatives considered:** at least 2 things you thought about.
- **What you chose** and **why** (cite specific trade-offs — relevance, performance, lesson alignment).
- **What you'd change next time.**

Required entries:

1. **Which quote did you choose, and why does the *animation* you paired with it actually fit the meaning** — not just look pretty? List two animations you considered and rejected.
2. **How did you handle nested quotation marks** in the quote string (e.g. `Einstein said "Imagination..."`)? Did you escape with `\"`, swap to single quotes, or rewrite the sentence? What's the trade-off?
3. **Did you store the quote+author as one string, two strings, or an object?** What did the choice cost you when you tried Stretch #1?
4. **What would you change if this had to display 100 different quotes a day?** Pick one specific improvement (lazy-load animations, cache by date, preload next quote) and say why.

> Generic answers will lose points. Specific trade-offs earn full marks.

## 🪞 Reflect on Your Work

Answer in 2-3 sentences each, in this README under your TODO commits. Your tutor reads these as part of grading.

1. **What did you learn that you didn't know before?** Name the most surprising thing — an attribute that wasn't a property, a Lottie URL that 404'd, an escape-char gotcha.
2. **How did you collaborate with AI?** If you used Claude / ChatGPT / Cursor / Copilot, what part of the work did *you* contribute — the prompt, the verification, the design decision, the bug-fix? If you didn't use AI, what was the hardest thing to figure out alone?
3. **How do you know your code works?** Describe one specific test — a refresh you ran, a screenshot, a network check.

> AI is a great collaborator. Owning your thinking, verifying the output, and explaining your design choices is what *learning* looks like in this course.

## Submit

When the Verify checklist is green, head to **[/learn/w2/certification](/learn/w2/certification)** and submit your project link. Make sure your **Design-Choice Journal** section is filled in inside your lesson note.

<!-- claude-template-fix: readme-v3 -->

<!-- claude-template-fix: notes-migration-v1 -->
