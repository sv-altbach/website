---
name: Schachverein Altbach
description: An editorial club site that takes on Dark Academia colours in dark mode
---

<!-- SEED: records the direction chosen before implementation. Only the colour tokens, corners and shadows exist in code so far; re-run `/impeccable document` once there's code to capture the actual tokens and components. -->

# Design System: Schachverein Altbach

## Overview

One editorial, magazine-like design with two moods. Light mode is a clean printed page. Dark mode keeps the same layout, type and spacing, and only changes the colours to the walnut, parchment and brass of Dark Academia.

It should feel open and easy to approach for parents, with enough tradition to suit a club that has played since 1954. Photos of real club life carry the pages, in both modes.

Style references: [Editorial](https://trends.daisyui.com/trend/editorial-design/) for the look and feel, [Dark Academia](https://trends.daisyui.com/trend/dark-academia/) for the dark mode colours only.

## Colors

The direction is decided. The exact values are a starting point and may be tuned during implementation, as long as text keeps WCAG AA contrast.

| Role                               | Token                          | Light                          | Dark                          |
| ---------------------------------- | ------------------------------ | ------------------------------ | ----------------------------- |
| Background                         | `background`                   | White `#ffffff`                | Dark walnut `#1e1611`         |
| Cards, popups, header, footer      | `card`, `popover`              | White, separated by thin lines | Lighter walnut `#2b2019`      |
| Text                               | `foreground`                   | Near-black `#161616`           | Parchment `#ede1c8`           |
| Secondary text                     | `muted-foreground`             | Grey `#5c5c5c`                 | Faded parchment `#b8a78a`     |
| Links and highlights               | `link`, `ring` (focus)         | Crest red `#c4232b`            | Brass `#d9b25f`               |
| Buttons                            | `primary`                      | Crest red, white text          | Crest red, white text         |
| Quiet, hover and selected surfaces | `secondary`, `muted`, `accent` | Pale grey `#f4f4f4`            | Raised walnut `#3a2c22`       |
| Thin lines                         | `border`                       | Light grey `#dcdcdc`           | Walnut line `#4a392d`         |
| Form field borders                 | `input`                        | Mid grey `#767676`             | Worn wood `#8a7560`           |
| Errors and destructive actions     | `destructive`                  | Deep red `#a51d24`, white text | Soft red `#f08a80`, dark text |

The tokens are defined in `src/styles.css` under shadcn's variable names, each with its light and dark value, so components need no separate dark styling. Use them as Tailwind classes (`bg-card`, `text-muted-foreground`). `primary` is only for fills; coloured text uses `link`, which turns brass in dark mode.

## Typography

A serif for headings and a very readable sans-serif for body text, the same in both modes. The mockup used Newsreader and Libre Franklin; the final fonts are [to be resolved during implementation].

## Layout

Clear, left-aligned editorial columns with generous white space. The mockup pairs a large headline with one large photo, followed by a row of key facts (time, place, cost).

## Elevation & Depth

Flat. Thin lines and spacing separate content, not shadows. Tailwind's `shadow-*` scale is switched off in `src/styles.css`.

## Shapes

Square corners on buttons and photos, as in the mockup. Tailwind's `rounded-*` scale is switched off in `src/styles.css`; `rounded-full` remains for shapes that must be round, such as radio buttons.

## Do's and Don'ts

### Do:

- **Do** follow the device's colour setting by default and offer a light, dark and system switch in the header.
- **Do** make dark mode as welcoming as light mode, with the same friendly photos.
- **Do** keep the main button crest red in both modes.

### Don't:

- **Don't** add parchment textures, ornaments or a separate typeface for dark mode. Only the colours change.
- **Don't** use red text on the walnut background. Links turn brass in dark mode.
- **Don't** use a dark, moody chess stock photo as a visitor's first impression.
