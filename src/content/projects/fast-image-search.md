---
title: Fast Image Search
order: 5
summary: Visual similarity search with CLIP embeddings and a FAISS index.
tools: [Python, CLIP, FAISS]
contribution: I built a lightweight image retrieval system that represents images with CLIP and searches those representations with FAISS.
---
## The problem

A filename rarely captures what an image looks like. Searching by visual content requires a representation that can group similar images together.

## Technical approach

CLIP converts images into dense vectors. FAISS indexes the collection so a query image can retrieve nearby vectors and return their corresponding images.

## Current status

The retrieval pipeline connects image encoding, indexing, and nearest-neighbor lookup. Its output is a set of visually related images for a query.
