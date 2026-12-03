# RUBRIC.md: how your spec is reviewed

Akshay uses this page to review your SPEC.md. You use the same page to check your own spec first. No surprises.

The review arrives as a GitHub issue on your repo. Its title is one of these:

- **Spec review: GO** means start building. You may also get some suggestions. Suggestions do not stop you.
- **Spec review: FIX FIRST** means change something first, then send the spec again.

## Part A: Blockers (these mean FIX FIRST)

Your spec gets FIX FIRST only for these 3 things. Each one would break the build today.

1. **The app needs something we cannot build today.**
   It needs a login, a server, sharing data between users, or an API key.
   Alerts or alarms while the app is closed also need a server.
   Fix: make a version for one person on one phone. It can show what is due when the person opens it.
2. **Fewer than 3 checks, or a check that nobody can test.**
   A stranger must be able to do each check and say pass or fail.
   "The app is easy to use" is not a check. "See: Maths shows 73%" is a check.
3. **No "Not doing" section.**
   Fix: write at least 3 things the app will not do.

## Part B: Suggestions (you still get GO)

These make a spec sharper. They do not stop you from building.

1. **Features:** 3 is a good size for today. More is fine, but building takes longer. Put the features in order, most important first. If time runs out, the last ones move to "Later".
2. **Person:** one real person, not a group. "Priya, a hostel first-year" is better than "students".
3. **Pain:** it says how often the problem happens. Weekly or more is best.
4. **Story of use:** it goes step by step. It talks about actions and results, not screens.
5. **What the app remembers:** it uses real sample data, like your real subjects or real expenses.
6. **Checks:** every check starts from an empty app. At least one check is an edge case.
7. **Edge cases:** empty input, zero, wrong input and too many items are covered.
8. **Not doing:** at least 3 items. **Later:** your extra ideas wait here.
9. **Look and feel:** 3 words.
10. **No `[TO DECIDE]` left** in the spec.

## Part C: What a review looks like

Every review has:

1. The verdict: GO or FIX FIRST.
2. One thing you did well.
3. At most 3 questions to make the spec sharper.

## Check your own spec (self-check)

Before you push "SPEC ready for review", answer these with yes or no:

1. Does the app work for one person, on one phone, with no login and no server?
2. Does it have at least 3 checks, each with Start, Do and See?
3. Can a stranger do each check and say pass or fail?
4. Is there a "Not doing" list?

Four yeses means your spec is ready.

Also look at the number of features. 3 is a good size for today. If you have more, put them in order, most important first.
