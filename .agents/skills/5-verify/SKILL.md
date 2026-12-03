---
name: 5-verify
description: Step 5. Runs every check from SPEC.md on the live site, at phone size, in the browser. Writes VERIFY.md with pass or fail. Then uses the app as the Person and lists the top 3 problems. Use when the team types /5-verify or asks to test the live site. Don't use while building parts (use 4-build). Use the browser only once per team.
---

# Step 5: Verify the live site

You test the real live site, the one people will use. You test it like a stranger: Start, Do, See.

## 1. Get ready

1. Get the newest save points: `git pull --no-rebase --no-edit`.
2. Check that everything is pushed: `git status`. If there is unsaved work, save and push it first.
3. Read the checks in SPEC.md.
4. Read the footer in `index.html`. Note the part number, for example "Part 4".
5. Find the live site address. Run `git remote get-url origin`. For `https://github.com/OWNER/REPO`, the live site is `https://owner.github.io/REPO/` (owner in small letters).

## 2. Wait for the newest part to be live

If you test an old version, you get false failures. So check the footer first, without the browser:

1. Windows: `curl.exe -s "https://owner.github.io/REPO/?nocache=1"`
   Mac: `curl -s "https://owner.github.io/REPO/?nocache=1"`
2. Look for the part number in the result, for example "Part 4".
3. If it is an old part, say: "GitHub is still updating the live site. I will check again in 30 seconds." Then check again. Change the nocache number each time.
4. After 5 tries, stop. Ask the team to put up the red sticky note.

## 3. Run the checks in the browser

1. Open the browser at phone size: 390 pixels wide, 844 pixels high.
2. For each check in SPEC.md:
   1. Open `https://owner.github.io/REPO/?reset=1&check=1` so the app starts empty. Use the check's number in the address, so every check gets a fresh page.
   2. Do the "Start" steps using the app.
   3. Do the "Do" step.
   4. Compare what you see with "See". Pass only if it matches.
   5. Write one short note.
3. Do not fix anything during the checks. Just record.

**If you cannot use the browser:** ask the tester to do each check on their phone. Ask one check at a time: "Did you see exactly this? Yes or no?" Record the answers.

## 4. Write VERIFY.md

Use this shape. The rows below are only an example. Use the team's own checks.

```
# VERIFY.md

Tested: Part 4 on the live site, phone size (390 wide).

| Check | Result | Note |
|---|---|---|
| Check 1: Skipping a class lowers the percentage | PASS | Showed 73% in red. |
| Check 2: Empty name | FAIL | Added a blank subject. Expected a message. |

Result: 3 of 4 checks pass.
```

Then save and send: `git add -A; git commit -m "Verify: 3 of 4 checks pass"; git push`

## 5. Be the Person (skip if Akshay says time is short)

1. Read the Person and "When and where" in SPEC.md.
2. Use the app as that person. Example: "You are Priya, a hostel first-year, on a phone, in a hurry."
3. List the top 3 problems you felt. Plain words. One line each.
4. Add them to VERIFY.md under "## As the Person".
5. Ask the team: "Which of these do you want to fix?" The team decides.

## 6. Fixes after verify

1. A failed check is a bug. Fix it like in `/4-build`, then push.
2. A change in what the app does goes into SPEC.md first.
3. Do not run the full browser test again. The tester checks the fixes on the phone.
4. Say: "Verify is done. Next: write the README and put your live link in the Google Doc. Akshay will tell you when."
