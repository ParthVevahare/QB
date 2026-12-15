---
name: QB field guide
colors:
  action: "#124d39"
  paper: "#f9f9f4"
  ink: "#192f29"
  surface: "#fffefa"
  accent: "#14573f"
typography:
  display:
    fontFamily: "Nunito Sans, sans-serif"
    fontWeight: 900
    lineHeight: 1.05
    letterSpacing: "-0.035em"
  heading:
    fontFamily: "Fraunces, Georgia, serif"
    fontWeight: 550
  question:
    fontFamily: "Nunito Sans, sans-serif"
    fontWeight: 650
    fontSize: "16px"
    lineHeight: 1.45
rounded:
  control: "8px"
  card: "12px"
components:
  button-primary:
    backgroundColor: "{colors.action}"
    textColor: "#ffffff"
    rounded: "{rounded.control}"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
  search:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.control}"
  topic:
    backgroundColor: "#f1f3ed"
    textColor: "#52605a"
  question-card:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.card}"
---
# QB field guide

## Overview

The cover belongs to the working bank. A student can choose a subject or search without dismissing an introduction. The winter scene is taken from the supplied QB artwork. A continuous sky gives the two themes the same horizon.

## Colors

The print palette pairs warm paper with pine ink, an orange full stop and green actions. Night mode uses blue-black, pale type and mint against the moonlit scene. Use tokens in app/field.css and app/globals.css.

Use the light palette above for daytime reading. In dark mode, use #12181c for the canvas, #192226 for panels, #f4f5ea for text, #a0eccb for accents and #87efc4 for primary actions.

## Typography

The Question Bank title uses Nunito Sans at weight 900. Fraunces sets the result count and solution headings. The broad serifs echo the engraved mountain contours. Nunito Sans carries controls and equations in the question list. KaTeX handles typeset working.

Scale the desktop cover title from 48px to 84px. Keep the list count at 23px and source details at 13px. Use 15px question text on small screens.

## Layout

A 1160px maximum measure aligns the masthead, cover, subject navigation, controls and list. Display full prompts, including line breaks. Use thin rules to separate questions. Keep source and marks together above the text. At 820px the topic and progress controls move below the question. At 680px the artwork moves beneath the cover copy. Maintain touch-sized controls and keyboard focus. Restrict long equations to their own scrolling containers.

## Components

- Primary actions use white on pine. Give the practice button 18px horizontal padding and a 47px desktop height. Keep touch controls at least 44px high on the main toolbar.
- Secondary buttons and search share a thin border and 8px corners. Show a focus outline around the entire search field.
- Use a 3px underline for the selected subject. Topic buttons filter the list. Underline the selected topic.
- Separate questions with thin rules. Use 12px corners on the question and solution panels. Keep the solution hidden until requested.

## Interaction

Practice starts from the current matches, with up to five unique IDs in the URL. Keep the sequence fixed as progress changes. Never reveal answers automatically. Separate self-reported completion from assessed marks. Keep account and guest storage separate.

Keep the mountain ridge still. Let the sun and moon rise and fall behind the peaks, sway the firs, and move reflections downstream. Show drifting snow only at night. Stop when paused, hidden or outside the viewport. Reduced motion uses the static scene. Frequent operations such as typing and question navigation should respond immediately. Reserve short ease-out movement for pointer feedback and occasional dialogs.
