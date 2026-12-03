---
title: AI Digital Wardrobe
order: 8
summary: Turning clothing photos into a searchable wardrobe and weather-aware outfit recommendations.
tools: [Python, Flask, PyTorch, FashionCLIP, React]
contribution: I built the clothing-image processing API, adapted FashionCLIP prompts, and evaluated how reliably the system could identify garment categories.
repository: https://github.com/mariamauco/Spr26DigitalWardrobe
---
## The problem

Clothing photos arrive with busy backgrounds and inconsistent framing. A wardrobe app first needs to isolate the item and identify it before it can use the item in a recommendation.

## Technical approach

A Flask pipeline removes backgrounds, filters images, and uses FashionCLIP for two-stage classification. The system first predicts a broad category, then a finer garment type. The recommendation work incorporates weather and the user’s style preferences.

## Recorded results

In the saved evaluation of 832 examples, the classifier identified 751 broad garment categories correctly (90.3%). When given the correct broad category, it identified 540 fine categories correctly (64.9%).
