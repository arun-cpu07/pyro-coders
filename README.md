# Spec-first starter

This is the starter for a spec-first app. A team of students writes the spec. An AI agent builds the app from it, one part at a time. The team checks every part.

At the finish line, the team rewrites this README for their own app.

## The steps

1. **Think.** Write an Idea Card with the four P's: Person, Pain, Paper, Power.
2. **Spec.** Type `/2-spec`. The agent asks questions and writes SPEC.md from your answers.
3. **Review.** Akshay reviews SPEC.md. The answer is GO or FIX FIRST.
4. **Plan.** Type `/3-plan`. The agent splits the spec into parts in TASKS.md.
5. **Build.** Type `/4-build`. One part at a time. The tester tests each part on a phone.
6. **Handoff.** Type `/handoff`. The work moves to the other laptop.
7. **Verify.** Type `/5-verify`. The agent runs every check on the live site.

## What is in this folder

| File | What it is |
|---|---|
| `AGENTS.md` | The team rules. The agent reads them before every message. |
| `.agents/skills/` | One skill for each step. A skill is a file of instructions. It is just text. |
| `SPEC-TEMPLATE.md` | The headings of a spec, with help text. |
| `RUBRIC.md` | How Akshay reviews your spec. |
| `TASKS.md` | The plan. It travels between the laptops. |
| `TESTER.md` | The tester's page. The agent rewrites it after every push. |
| `index.html` | The app. It starts as a "Coming soon" page. |

## Credits

The skills in this starter borrow ideas from these projects. They are good next steps.

- [Addy Osmani's agent-skills](https://github.com/addyosmani/agent-skills), especially `interview-me` and `idea-refine`.
- [Matt Pocock's skills](https://github.com/mattpocock/skills), especially `grill-me`, `to-spec` and `handoff`.
- [GitHub spec-kit](https://github.com/github/spec-kit). Its "constitution" idea is our `AGENTS.md`.

Starter made by Akshay Kumar K for the AI Foundations workshop at Coimbatore Institute of Technology.
