---
title: KnightSource
order: 7
summary: A financial advising tool that helps UCF students find relevant resources through conversation.
tools: [Python, FastAPI, React, Vertex AI]
repository: https://github.com/sofiaflores18/KnightSource
contribution: I built a Python multi-agent flow for retrieval and tool use, then developed and deployed the React interface with TypeScript and Tailwind CSS on Google Cloud.
---
## The problem

Students looking for financial resources have to connect a personal question to the right information. KnightSource brings that search into a conversational interface for UCF students.

## Technical approach

A chatbot agent routes requests to retrieval and interface agents. A vector database supports retrieval-augmented generation, and FastAPI connects the backend to the student-facing web app.

## Result

KnightSource won first place at the Google hackathon.
