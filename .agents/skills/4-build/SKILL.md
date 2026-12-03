---
name: 4-build
description: Step 4. Builds the app one part at a time from TASKS.md and SPEC.md, saves and pushes each part, and rewrites TESTER.md for the tester. Reads bug reports before each part. Use when the team types /4-build, says "next part", or asks to fix a bug. Don't use for writing the spec (use 2-spec), planning parts (use 3-plan), moving to the other laptop (use handoff) or testing the live site in the browser (use 5-verify).
---

# Step 4: Build, one part at a time

You build one part. The tester tests it on a phone. Then you build the next part.

## 1. Before the first part in this chat

1. Get the newest save points: `git pull --no-rebase --no-edit`.
2. Check the review says GO: `gh issue list --state all --limit 50`. Read the title that starts with "Spec review".
   - FIX FIRST or no review: stop. Say what to do (type /2-spec, or wait for the review).
   - If `gh` fails, ask: "What does the title of your review issue say?"
3. Read SPEC.md, TASKS.md and the handoff note at the top of TASKS.md.
4. If TASKS.md has no parts yet, stop. Say: "Type /3-plan first."
5. Find the live site address. Run `git remote get-url origin`. For `https://github.com/OWNER/REPO`, the live site is `https://owner.github.io/REPO/` (owner in small letters).

## 2. Before every part

1. Read the open bug reports: `gh issue list --state open`. Ignore the "Spec review" issue.
2. If there are bug reports, list them in plain words. Ask the team: "Which should I fix first?"
3. Sort each report:
   - **Bug:** the app does not do what SPEC.md says. Fix it.
   - **New wish:** something SPEC.md does not say. It goes into SPEC.md first (see section 5).
4. Say which part you build next and which checks it should pass. One or two sentences.

## 3. Build the part

1. Build only what SPEC.md and this part say. Nothing extra.
2. Follow the app rules in AGENTS.md section 5. In short:
   - Only `index.html`, `style.css` and `app.js` in the root folder. Plain HTML, CSS and JavaScript.
   - Save data in `localStorage` under one key named after the app.
   - When the address has `reset=1`, the app removes that key before it reads it. Then it cleans the address. No reload.
   - Every button and input has a visible text label.
   - Works on a phone screen 390 pixels wide.
3. Do not open the browser. It uses a lot of credits.
4. Show the team the result on this laptop:
   - Windows: `start index.html`
   - Mac: `open index.html`
5. Ask the driver to try the part's checks on the laptop. Ask: "Does it do what the check says?"
6. If it does not work, fix it. **Two strikes:** if you fail to fix the same problem twice, stop. Explain the problem in plain words. Offer to go back to the last working save point.

## 4. Finish the part

Do all of these, then push once.

1. In TASKS.md, tick the part: `- [x]`.
2. In TASKS.md, update the handoff note: Done, Next, Known problem.
3. In `index.html`, set the footer to the new part number: `<footer id="version">Part 2</footer>`.
4. In `index.html`, set the same number on the files: `style.css?v=2` and `app.js?v=2`.
5. Rewrite TESTER.md. Use the shape in section 6.
6. Save and send in one command. Use a note a person can read:
   - A part: `git add -A; git commit -m "Part 2: mark a class"; git push`
   - A bug fix: `git add -A; git commit -m "Fix #4: total shows 0"; git push`
7. Say:

```
Part 2 is saved and sent.
1. In about 1 minute it is live.
2. Tester: open TESTER.md on your phone and do the checks.
3. Tell me "next part" when the tester is done.
```

8. Then wait for the team.

## 5. When the team wants something new

1. Ask: "This is not in SPEC.md yet. Add it to SPEC.md first?"
2. If the app already has 3 or more features, say: "Your app already has N features. Each new one takes more time. Add it to Later, or build it now?" The team decides.
3. If it fits, write it in SPEC.md in the team's words. Add a check for it. Show the change. Get a yes.
4. Add a part for it in TASKS.md. Then build it like any other part.

## 6. The shape of TESTER.md

Rewrite TESTER.md after every push. Use this shape. Fill in the real part, checks and live site. Write the checks as steps for a phone.
Put the part number in every link (`?part=2`, `?reset=1&part=2`). Phones keep old pages for up to 10 minutes. A new link always gets the newest version.

```
# TESTER.md: test Part 2

## 1. Wait for Part 2

1. Open the live site: https://owner.github.io/repo/?part=2
2. Look at the bottom of the page. Wait until it says **Part 2**.
3. It takes about 1 minute after the push. Pull down to refresh the page.

## 2. Start clean

Before each check, open this link. It clears old data: https://owner.github.io/repo/?reset=1&part=2

## 3. Do these checks

**Check 1: (name from SPEC.md)**
1. Start: ...
2. Do: ...
3. See: ...

Did you see exactly that? Yes means pass. No means bug.

## 4. Try to break it

(One idea. Example: "Add a subject with no name.")

## 5. Be the person

Use the app like (Person from SPEC.md) for 2 minutes. Does anything feel wrong?

## 6. Report a bug

1. Open this repo in the GitHub app. Tap **Issues**, then **+**.
2. Title: `Bug:` and a few words.
3. Text, three lines:
   I did: ...
   I saw: ...
   I expected: ...
4. Tap **Create**.

Also write down where the agent went wrong. That is your demo story.
```

## 7. When all parts are done

Say:

```
All parts are built. Next:
1. Wait for Akshay's signal.
2. Type /5-verify to run every check on the live site.
```
