---
title: Phaser Intersection Simulator
order: 2
summary: A 2D traffic simulation for exploring intersections, vehicle flow, and signal timing.
tools: [TypeScript, Phaser, HTML5 Canvas]
contribution: As an undergraduate researcher at UCF, I built a Phaser simulator that makes a road network and the movement of vehicles visible in the browser.
repository: https://github.com/sofiaflores18/crisissim-phaser-prototype
media:
  src: /images/projects/phaser-intersection-simulator.webp
  alt: Illustrated top-down view of traffic and crosswalks at a four-way intersection
  detailSrc: /images/projects/phaser-riverside.webp
  detailAlt: Running Phaser prototype with a vehicle on the branching Riverside Bend road network
  caption: Riverside Bend running in the Phaser prototype.
---
## The problem

The layout of an intersection affects the routes vehicles can take. A small interactive simulator makes it easier to inspect what happens where roads meet and to compare different network layouts.

## Technical approach

TypeScript defines the road graph and simulation logic. Phaser draws the network and animates the vehicle. In the map-generation experiment, candidate layouts were checked for road geometry and clearance before being used in the simulator.

## Recorded results

The exploratory programmatic search produced an accepted map for each of three graph layouts: branching, grid, and riverside. Each graph had a budget of 21 candidate layouts. This experiment evaluated map geometry and navigation.
