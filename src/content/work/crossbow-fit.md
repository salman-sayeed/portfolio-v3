---
title: Crossbow Fit
summary: Online store and back office for a Bangladeshi clothing brand, built for phones on slow mobile data.
type: client
status: completed
role: "Full-Stack Developer"
year: "2026"
categories: [web]
stack: [Astro, TypeScript, Cloudflare Workers, D1, R2, Tailwind CSS, zod]
highlights:
  - Catalog, filters and search work without JavaScript
  - Order workflow with roles, call notes and an append-only audit log
  - Courier booking with Pathao, Steadfast and Carrybee
# cover: ../../assets/work/crossbow-fit/cover.webp
live: https://crossbowfit.studio/
repo: https://github.com/salman-sayeed/crossbow-fit
featured: true
order: 1
draft: false
---

## Overview

Crossbow Fit is the online store and back office of a small clothing brand from Bangladesh, selling menswear, womenswear, unisex pieces and accessories. It's a pnpm monorepo with two small Astro apps, a store and an admin, on Cloudflare's free tier.

## The problem

It's built for local shoppers on phones and slow mobile data, and for a small team that confirms every order with a phone call before it ships. No customer accounts and no payment gateway: cash on delivery, bKash and Nagad are verified by the team.

## What I built

**Store:** filters, sort and search that work without JavaScript · side cart that re-checks prices and stock with the server · guest checkout with COD, bKash or Nagad (partial advance allowed) · order tracking with order number + phone.

**Admin:** order workflow (placed → confirmed → packed → shipped → delivered) with call notes and payment verification · sysadmin, admin and mod roles · customer phone check with a delivery risk score · courier booking with webhook or polling updates · reports and an activity log.

## Hard parts

### Never trust the cart

Totals, delivery and discounts always come from the database. TODO: how you did it.

### Couriers fail. The store shouldn't.

Courier integrations sit behind timeouts and a circuit breaker. TODO: what broke first.

### An audit log nobody can edit

Every admin action is logged, and the database enforces append-only. TODO: why it mattered.

<!-- ## Results

TODO: Lighthouse mobile score, JS size on the product page, $0/month hosting.

## What I'd do next

TODO: one or two honest sentences. -->
