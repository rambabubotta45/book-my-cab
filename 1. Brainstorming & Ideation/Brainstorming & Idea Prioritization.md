# Brainstorming & Idea Prioritization

## Problem Statement
Booking a reliable cab quickly, at a fair price, with transparent tracking, is still
inconsistent across regions. This project builds a full-stack cab booking platform
covering the rider, driver, and admin workflows end-to-end.

## Idea
**Cab Booking App (UCab App)** — a MERN stack application that lets a rider:
- register/login,
- browse available cabs (with search/filter/sort),
- book a ride between a pickup and drop location,
- track and review past bookings,

while an **admin** manages users, cabs, and bookings from a dashboard.

## Prioritization (MoSCoW)

| Priority | Feature |
|---|---|
| Must Have | User auth (login/signup), cab listing, ride booking, my bookings, admin CRUD for cabs/users |
| Should Have | Fare calculation, booking status tracking, search/sort on cab list |
| Could Have | Ride cancellation/rescheduling, receipt download, scheduled bookings |
| Won't Have (v1) | Live GPS tracking, in-app payments, driver mobile app |

## Target Users
- **Rider** — books and tracks cabs
- **Driver** — accepts/updates ride status (data model in place; UI planned for a future phase)
- **Admin** — manages the platform (users, cabs, bookings, analytics)
