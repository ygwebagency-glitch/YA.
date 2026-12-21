# Skills Section Motion Architecture

Feature directory:
src/features/skills

## Responsibilities

skills-motion.config.ts
Centralized animation parameters.

skills.animations.ts
Registers section-scoped reveal animations.

useSkillsAnimations.ts
Manages responsive GSAP lifecycle, cleanup,
layout refresh and filter transitions.

SkillsMotion.tsx
Provides the semantic section wrapper and
animation lifecycle connection.

skills-motion.css
Scoped motion and accessibility safeguards.

## Shared dependencies

src/animations/gsap.config.ts
src/animations/scroll-replay.ts

## Agency migration considerations

Keep motion components independent of personal
or agency branding.

Reuse the same animation controller for future
marketplace expertise and agency capability sections.

Verify current dependencies and actual browser
behavior before future migration.

This document describes the intended implementation.
Runtime verification remains pending.
