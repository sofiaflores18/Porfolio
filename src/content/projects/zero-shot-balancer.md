---
title: Zero Shot Balancer
order: 1
summary: Teaching a two-wheel robot to hold its balance as the world underneath it changes.
tools: [Python, MuJoCo, PyTorch, PPO]
contribution: I built the simulation environment generator. It changes terrain slope, surface friction, and external pushes at episode reset so the same controller can be tested under different conditions.
repository: https://github.com/Adammouedden/ZeroShotBalancer
media:
  src: /images/projects/zero-shot-balancer.webp
  alt: Two-wheel balancing robot on the blue checked floor of a MuJoCo simulation
  caption: A 60-second control-policy rollout on the smooth command schedule.
  video: /images/projects/zero-shot-balancer.mp4
---
## The problem

A policy that learns to balance on a single floor can depend on that floor’s friction and slope. The challenge is to stay upright when the robot encounters different conditions, without tuning a new controller for each one.

## Technical approach

A modular MuJoCo XML generator produces the training scenes. A PyTorch actor-critic policy uses pitch, angular velocity, and joint state to select wheel actions. The reward favors upright posture and smooth torque. A calibrated robot model provides a common world for comparing policies.

## Recorded results

In experiment STR-118, the team trained the reference and control PPO policies for 219,136 steps each. Their selected checkpoints ran for 60 simulated seconds per schedule with deterministic inference and evaluation seed 0.

| Command schedule | Control falls | Reference falls |
| --- | ---: | ---: |
| Smooth | 0 | 2 |
| Hard | 25 | 9 |

The control policy stayed upright throughout the smooth recording. The harder commands exposed a trade-off: it tracked wheel speed more closely but fell more often than the reference policy. These counts describe the two recorded schedules in the calibrated simulator.
