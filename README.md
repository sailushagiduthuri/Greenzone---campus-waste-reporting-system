# GreenZone Campus Waste Reporting System

GreenZone is a campus waste reporting platform designed to help students, staff, and administrators report waste-related issues, track progress, and manage campus sustainability efforts.

## Overview

This application provides a simple workflow for:
- Reporting waste or sanitation issues from campus locations
- Tracking report status and updates
- Viewing leaderboards and campus engagement metrics
- Managing notifications and administrative actions
- Supporting role-based access for users and admins

## Features

- User signup and login
- Waste report submission and tracking
- Admin management and role updates
- Notifications for report activity
- Leaderboard and status pages
- MongoDB-backed data storage

## Tech Stack

- Next.js
- TypeScript
- MongoDB
- Node.js

## Getting Started

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up your environment variables, including a MongoDB connection string:
   ```bash
   MONGODB_URI=mongodb://localhost:27017/greenzone
   MONGODB_DB=greenzone
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```

## Project Structure

- src/app - Application pages, routes, and API endpoints
- src/app/api - Backend API logic and database helpers
- public - Static assets

## Notes

The project uses MongoDB for persistence and includes API routes for reports, admin management, notifications, and user authentication.

## License

This project is intended for educational and campus sustainability use.

