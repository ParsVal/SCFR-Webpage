---
version: alpha
name: South Cotabato Family Rondalla
description: A concert programme brought to the web, with stage photography and restrained brass-gold details.
colors:
  primary: '#d9b76f'
  background: '#111210'
  surface: '#1b1c18'
  foreground: '#f5f1e8'
  muted: '#b7b6ac'
  border: '#414239'
  danger: '#ffb4ab'
typography:
  display:
    fontFamily: "Georgia, 'Times New Roman', serif"
  sans:
    fontFamily: 'Arial, Helvetica, sans-serif'
rounded:
  DEFAULT: '0.375rem'
spacing:
  page-max: '80rem'
  section-gap: '7rem'
components:
  button:
    backgroundColor: '{colors.primary}'
    textColor: '{colors.background}'
  dialog:
    backgroundColor: '{colors.background}'
    textColor: '{colors.foreground}'
  input:
    backgroundColor: '{colors.surface}'
    textColor: '{colors.foreground}'
  help:
    textColor: '{colors.muted}'
  scrollbar:
    backgroundColor: '{colors.border}'
  error:
    textColor: '{colors.danger}'
---

# SCFR design system

## Overview

North Star: a black concert programme, brass instrument details, and an illuminated stage. Audience: supporters of the South Cotabato ensemble, primarily on phones in the Philippines. English copy, en-PH formatting; event times use Asia/Manila. Hybrid: expressive landing page, booking preview, sign-in and organizer dashboard. The user supplied Kwerdas of the South and PHP 250; date, venue and actual member codes remain unknown. No live booking or payment is authorized in this prototype.

Signature: an undimmed copy of the stage photograph sits above the dark overlay, revealed through a soft 245px cursor-following mask on hover. The reveal fades out on pointer leave. A left-side gradient protects headline contrast. Touch and reduced-motion use the static photograph. Avoid neon gold, glass cards and invented awards. Compared split-photo and full-photo layouts; chose a full stage image to foreground actual performers and preserve the requested spotlight.

## Colors

Frontmatter colors map to identically named CSS variables in src/app/globals.css. CSS is the runtime owner, mirrored here; Tailwind theme aliases and shared components consume these variables. Dark only; gold marks actions, muted text remains readable. Danger has explicit text, never color alone. Global scrollbar uses border for thumb, background for track, muted for hover and primary for active.

## Typography

Georgia gives concert titles an expressive italic voice. Arial keeps navigation and forms familiar and compact. Display sizes scale with viewport; body text is at least 14px. No external font dependency.

## Layout

80rem content maximum, 6vw gutters. Hero image and oversized title lead to an event detail strip, ensemble story, cause, booking invitation and FAQ. Mobile stacks all columns below 760px. Dialog is bounded by viewport with internal scrolling. Images reserve dimensions.

## Elevation & Depth

Flat tonal surfaces and thin rules. Photo overlays carry the hero, dialog receives one dark backdrop. No decorative card shadows.

## Shapes

6px controls, rectangular photographs, a circular supplied ensemble portrait. Ticket preview uses a dashed stub separator.

## Components

Shared shadcn Button, Input and Dialog own controls; FormField composes labels and errors. Gold solid for primary, outline/ghost for secondary. Visible gold focus, lighter hover and subtle pressed state; disabled fades and remains noninteractive. Errors are inline and focus first invalid field. Dialog uses Radix focus trap, Escape and explicit focus restoration to the originating ticket button. Event date/time use display text; no calendar or select popup is needed. Native tables show six bounded fictional reservations with search and status filters. Details/summary own FAQ disclosure. A dashboard live region announces saves and sample actions.

## Iconography

Lucide outline icons, usually 18px; decorative icons hidden from assistive technology. Actions retain text labels.

## Motion

Only the photographic spotlight follows fine pointers. Reduced motion and touch use a static image. Hover feedback lasts 180ms, no scroll reveals or automatic carousels.

## Content

Warm, direct English. Unknown details say To be announced. Payment and printed tickets clearly say preview or sample. No fabricated prices, testimonials or impact metrics.

## Do's and Don'ts

Use the supplied photographs and the unaltered provincial seal. Keep the booking preview honest. Do not imply a completed booking, payment or secure ticket issuance. Do not store attendee details in local storage or send them to a server.
