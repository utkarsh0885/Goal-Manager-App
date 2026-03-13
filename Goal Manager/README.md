# Goal Manager Web App

A simple and clean web application to manage your personal goals. Create, edit, complete, and delete goals with an intuitive user interface.

## Features

- ✨ Create new goals with title and description
- ✏️ Edit existing goals
- ✅ Mark goals as completed
- 🗑️ Delete goals
- 📋 View all goals in a beautiful card layout
- 🎨 Clean and responsive UI design

## Tech Stack

- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Backend**: Node.js with Express
- **Database**: Supabase (PostgreSQL)

## Project Structure

```
goal-manager/
├── public/
│   ├── index.html      # Main HTML file
│   ├── style.css       # Stylesheet
│   └── app.js          # Frontend JavaScript
├── supabase/
│   └── migrations/     # Database migrations
├── server.js           # Express server
├── package.json        # Dependencies
├── .env                # Environment variables
└── README.md           # This file
```

## Installation

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Environment Variables**
   The `.env` file contains your Supabase credentials:
   - `VITE_SUPABASE_URL`: Your Supabase project URL
   - `VITE_SUPABASE_ANON_KEY`: Your Supabase anonymous key

## Running the Application

1. **Start the Server**
   ```bash
   npm start
   ```

2. **Access the Application**
   Open your browser and navigate to:
   ```
   http://localhost:3000
   ```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/goals` | Get all goals |
| POST | `/goals` | Create a new goal |
| PUT | `/goals/:id` | Update a goal |
| PATCH | `/goals/:id/done` | Mark goal as completed |
| DELETE | `/goals/:id` | Delete a goal |

## Database Schema

**Table: goals**

| Column | Type | Description |
|--------|------|-------------|
| id | uuid | Primary key |
| title | text | Goal title (required) |
| description | text | Goal description |
| status | text | Status: 'pending' or 'completed' |
| created_at | timestamptz | Creation timestamp |

## Usage Guide

### Adding a Goal
1. Fill in the goal title (required)
2. Optionally add a description
3. Click "Add Goal"

### Editing a Goal
1. Click the "Edit" button on any goal card
2. Modify the title or description
3. Click "Update Goal"

### Marking as Complete
1. Click the "Mark as Done" button
2. The goal will show a strikethrough style and green background

### Deleting a Goal
1. Click the "Delete" button
2. Confirm the deletion in the popup

## Features Explained

- **Completed Goals**: Goals marked as completed show with a strikethrough effect and green background
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Real-time Updates**: All changes are immediately reflected in the UI
- **Form Validation**: Ensures required fields are filled before submission

## License

MIT
