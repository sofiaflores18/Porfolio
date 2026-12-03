---
title: ParkPilot
order: 3
summary: A national park trip-planning agent that builds itineraries from National Park Service sources.
tools: [Python, Hybrid retrieval, Itinerary planning]
contribution: I built a planning agent that connects park questions to saved National Park Service material, drafts daily itineraries, and flags trip requirements that still need evidence.
repository: https://github.com/sofiaflores18/ParkPilot
media:
  src: /images/projects/parkpilot.webp
  alt: ParkPilot’s Yosemite itinerary with draft activities, a requirements review, and source citations
  caption: A two-day Yosemite draft with Bridalveil Fall and Cook’s Meadow Loop.
---
## The problem

A trail suggestion is only part of planning a trip. A visitor also needs to know whether there is evidence for a route’s distance, access requirements, and fit with the rest of the day.

## Technical approach

ParkPilot filters passages to the requested park, retrieves them with both keyword and embedding search, and combines the rankings. A structured planning stage checks the draft against saved evidence. The interface keeps citations, conflicts, and unresolved requirements visible next to the itinerary.

## Current status

The local catalog records 141 route identities across 79 National Park Service park codes. Of those routes, 29 have distance evidence the itinerary checker can use as a hard constraint. The Yosemite example shows how a draft can be useful while questions about the trip remain open.
