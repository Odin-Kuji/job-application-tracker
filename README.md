# Job Application Tracker

A lightweight React application for organizing and tracking job applications throughout the recruitment process.

## Live Demo

[Try the live application](https://job-application-tracker-roan-six.vercel.app/)
 
The application is deployed on Vercel and can be used directly in the browser without installation.

## Application Preview

![Job Application Tracker Dashboard](screenshots/dashboard.png)

## Overview

The Job Application Tracker provides a centralized interface for managing job applications, monitoring their progress, and keeping application data organized.

The application runs entirely in the browser and uses localStorage to persist data without requiring a backend or external database.

## Features

- Create, view, edit, and delete job applications (CRUD)
- Track company names, job positions, application dates, and statuses
- Filter applications by their current status
- Automatically persist application data across browser sessions
- Display the total number of applications
- Validate and normalize form inputs
- Generate unique application IDs
- Handle empty states and filtered results
- Include example applications for demonstration purposes
- Support keyboard form submission and accessible form labels

## Tech Stack

| Technology | Purpose |
| --- | --- |
| React 19 | Component-based user interface |
| JavaScript (ES6+) | Application logic |
| CSS | Styling |
| Vite | Development and build tooling |
| localStorage | Client-side data persistence |
| Vitest | Automated testing |
| React Testing Library | Component and interaction testing |
| ESLint | Static code analysis |

## Getting Started

### Prerequisites

- Node.js 24 recommended
- npm

### Installation

Clone this repository and navigate to the project directory.

Install the dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL displayed in the terminal.

## Testing

Run the automated test suite:

```bash
npm test
```

The application includes seven automated tests covering:

- Loading persisted application data
- Handling invalid stored data
- Creating and persisting applications
- Editing and canceling changes
- Maintaining unique application IDs
- Filtering applications
- Handling empty application lists

## Code Quality

Run ESLint:

```bash
npm run lint
```

Create a production build:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Technical Concepts

This project demonstrates practical experience with:

- React state management using useState
- Side effects using useEffect
- Controlled forms and event handling
- Conditional rendering
- Immutable state updates
- Client-side data persistence
- Input validation
- Automated component testing

## Current Scope

This is a client-side application with a German-language interface.

Application data is stored locally in the user's browser. No authentication, cloud synchronization, or external database is required.

## Project Purpose

This project was developed as part of my software development portfolio to demonstrate practical frontend development skills, application logic, and software testing.

## Author

Kuji Ogbuagu

Computer Science Student 