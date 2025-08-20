# Student Management Portal

A comprehensive web application for managing student information with authentication, CRUD operations, file uploads, and data visualization.

## Features

- **Authentication**: Static login with session management
- **Dashboard**: Summary cards and charts for student analytics
- **Student Management**: Create, view, edit, and delete student records
- **Profile Images**: Upload and manage student profile pictures
- **Data Visualization**: Charts showing student distribution by class and gender
- **Responsive Design**: Mobile-friendly interface

## Tech Stack

- **Frontend**: Next.js 14, React 18
- **State Management**: Redux Toolkit
- **Styling**: TailwindCSS
- **Charts**: Recharts
- **File Handling**: Base64 encoding for images

## Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Login Credentials

- Username: `admin`
- Password: `admin123`

## Project Structure

```
student-management-portal/
├── app/
│   ├── dashboard/
│   ├── login/
│   ├── students/
│   ├── globals.css
│   ├── layout.js
│   └── page.js
├── components/
├── store/
├── hooks/
└── package.json
```

## Usage

1. Login with the provided credentials
2. Navigate through the dashboard to see student statistics
3. Create new students with profile images
4. View, edit, or delete existing student records
5. Use search and filter functionality in the student list

## Development

This project was built as a demonstration of modern React patterns and state management techniques.