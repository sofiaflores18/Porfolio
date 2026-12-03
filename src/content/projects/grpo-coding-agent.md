---
title: GRPO Coding Agent
order: 4
summary: A coding agent that learns from the tests its candidate solutions pass.
tools: [Python, PyTorch, GRPO]
contribution: I worked on a reinforcement learning loop that generates candidate programs, executes them against unit tests, and uses the results to refine code generation.
---
## The problem

A program can look convincing and still fail a test case. For a coding task with executable tests, the test outcomes provide a direct signal about behavior.

## Technical approach

Group Relative Policy Optimization compares several candidate solutions to the same task. Their relative test performance informs the update to the generation policy.

## Evaluation

The unit-test suite defines success for each coding task. Comparing candidates on the same tests makes it possible to see which behaviors improve during refinement.
