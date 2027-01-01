# Day 6: Matt Pocock's Skills for Real Engineers

A coding agent can produce a lot of code and still misunderstand the job. This repository is aimed at that gap. It collects small, reusable workflows for planning, implementing, testing and reviewing software, packaged as Markdown skill files that compatible coding agents can load.

That distinction matters: this is not a framework or a new model. Most of the useful material is instructions for the agent and the developer to follow.

## What is actually in the repo?

The README separates the skills into two groups:

- **User-invoked:** workflows you deliberately start, such as `grill-me`, `handoff`, `teach`, `implement` and `code-review`.
- **Model-invoked:** supporting practices the agent can reach for when a task calls for them, including `tdd`, `diagnosing-bugs`, `domain-modeling` and `codebase-design`.

The setup skill asks which issue tracker the project uses, which labels are used during triage, and where project documents should live. That's a small but useful detail: the workflows are meant to fit the conventions of the repository rather than assume every team works the same way.

The installation section covers Claude Code, Codex, GitHub Copilot, Gemini CLI and a more general `skills.sh` route. It also warns users to choose one installation method per agent; installing both the plugin and the editable skills copy can leave duplicate skills.

## Two files worth opening

The **[TDD skill](https://github.com/mattpocock/skills/blob/main/skills/engineering/tdd/SKILL.md)** is more specific than a generic instruction to "write tests first". It says tests should exercise public behaviour rather than private implementation details, asks the developer to agree on the interfaces (the document calls them *seams*) that will be tested, and recommends one test followed by one small implementation step. It also calls out weak tests: assertions that merely repeat the implementation, mocks that behave unlike the real dependency, and tests tied too closely to internals.

The **[code-review skill](https://github.com/mattpocock/skills/blob/main/skills/engineering/code-review/SKILL.md)** splits a review into two questions: does the change follow the repository's standards, and does it implement the originating specification? Keeping those reviews separate is sensible. Code can be tidy and still solve the wrong problem; it can also meet the ticket while ignoring the project's conventions. The skill asks for a fixed point to compare against and looks for the original spec. If no spec exists, it says to report that rather than invent one.

## A practical way to use it

For an existing project, run the setup flow first so the agent knows where issues and project documentation live. Before a non-trivial feature, use the requirements interview or documentation-oriented planning flow to pin down the expected behaviour. Then implement in small slices with the TDD workflow, and review the finished diff against both the project's standards and the original request.

That sequence is useful when an agent is working inside a codebase with existing conventions. It is less valuable for a throwaway script where there is no real spec, test boundary or team workflow to preserve.

## The trade-offs

These files do not enforce anything. They can ask an agent to write a failing test, but they cannot guarantee that the test is meaningful or that the implementation is correct. The result still depends on the model, the tools available to it, the quality of the project's own documentation, and whether the agent supports the skill and sub-agent features a workflow expects.

There is also some setup overhead. The repository has several installation paths, and the more involved flows expect an issue tracker and project-specific documents to be available. Treat the skills as a set of practices to adapt, not a button that turns an agent into a senior engineer.

## Repository snapshot — 1 January 2027

| Field | Verified value |
|---|---|
| Repository | [mattpocock/skills](https://github.com/mattpocock/skills) |
| Visibility | Public; not archived |
| Primary language | Shell |
| Topics | None listed in GitHub metadata |
| License | MIT |
| Stars | 363,835 |
| Forks | 30,764 |
| Latest tagged release | [v1.3.2](https://github.com/mattpocock/skills/releases/tag/v1.3.2), published 29 October 2026 |
| Latest commit seen in the repository API | 28 December 2026 — documentation links updated in four skill files |
| Star-count source | [GitHub repository API](https://api.github.com/repos/mattpocock/skills), checked 1 January 2027 |

The repository had also received a commit on 27 December titled `implement: call tdd before changing behaviour`. The latest tagged release is older than those December commits, so the recent maintenance signal here is the commit history rather than a new release.

## Who should look at it?

Developers already using coding agents for projects that need requirements, tests and review—not just quick code generation. The most useful part may be the individual skill files: even if you do not install the whole collection, the TDD and code-review documents are worth reading and adapting to your own workflow.

**Sources:** [Repository and README](https://github.com/mattpocock/skills), [TDD skill](https://github.com/mattpocock/skills/blob/main/skills/engineering/tdd/SKILL.md), [code-review skill](https://github.com/mattpocock/skills/blob/main/skills/engineering/code-review/SKILL.md), [v1.3.2 release notes](https://github.com/mattpocock/skills/releases/tag/v1.3.2), [GitHub API metadata](https://api.github.com/repos/mattpocock/skills).
