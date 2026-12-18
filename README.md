# JobTrack – Job Application Tracker

## Live Demo

- **Frontend:** https://job-track-smoky.vercel.app/
- **Backend API:** https://jobtrack-jkjh.onrender.com/api/applications
- **GitHub Repository:** https://github.com/VishakhaZ11/JobTrack

## About the Project

JobTrack is a full-stack MERN application designed to help users organize and track their job applications in one place.

It provides a dashboard to monitor application progress, manage job details, search for opportunities, and track application statuses.

## Features

- Dashboard displaying total applications, interviews, and offers.
- Add new job applications.
- Edit existing application details.
- Delete applications with confirmation.
- Search by company name, role, or location.
- Filter applications by status.
- Track job type, application date, salary, job link, and notes.
- Form validation and error handling.
- Responsive user interface.
- Persistent data storage using MongoDB Atlas.

## Technologies Used

| Technology | Purpose |
|---|---|
| React.js | Frontend UI |
| Vite | Frontend development and build tool |
| Node.js | Backend runtime |
| Express.js | REST API |
| MongoDB Atlas | Cloud database |
| Mongoose | MongoDB object modeling |
| Axios | Frontend API requests |
| CSS | Styling and responsive layout |
| Git & GitHub | Version control |
| Vercel | Frontend deployment |
| Render | Backend deployment |
| Code0 | AI-assisted development |

## Architecture

```text
                 React Frontend
                     |
                  Axios
                     |
               Express REST API
                     |
                  Mongoose
                     |
                MongoDB Atlas
```

## Project Structure

```text
JobTrack/
├── client/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
├── server/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   ├── package.json
│   └── .env
│
├── CODE0_USAGE.md
└── README.md
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/applications` | Retrieve all applications |
| POST | `/api/applications` | Create an application |
| PUT | `/api/applications/:id` | Update an application |
| DELETE | `/api/applications/:id` | Delete an application |

## Run Locally

### Prerequisites

- Node.js and npm
- MongoDB Atlas account
- Git

### 1. Clone the repository

```bash
git clone https://github.com/VishakhaZ11/JobTrack.git
cd JobTrack
```

### 2. Setup the backend

```bash
cd server
npm install
```

Create a `.env` file inside the `server` folder:

```env
PORT=5000
MONGO_URI=your_mongodb_atlas_connection_string
```

Start the backend:

```bash
npm run dev
```

### 3. Setup the frontend

Open another terminal:

```bash
cd client
npm install
npm run dev
```

Open the local Vite URL shown in the terminal, usually:

http://localhost:5173

## Testing

The following workflows were manually tested:

- Fetching application records from MongoDB.
- Adding new job applications.
- Editing application details.
- Deleting applications.
- Searching by company, role, and location.
- Filtering applications by status.
- Checking form validation and API responses.
- Testing the deployed frontend with the deployed backend.

## AI-Assisted Development Experience

Code0 was used during development as an AI coding assistant through the VS Code extension.

### Development Activities

1. **Repository Understanding:** Used Code0 to review the project structure and understand the existing React and backend setup.
2. **Frontend Development:** Used AI assistance while implementing application management functionality and dashboard components.
3. **Debugging and Refinement:** Used Code0 to help investigate UI and implementation issues, then manually checked the changes in the browser.
4. **Feature Integration:** Used Code0 to assist with integrating frontend API requests with the Express backend and MongoDB data flow.

All generated or suggested changes were reviewed, tested, and verified during development.

## Known Limitations

- The application does not currently include user authentication.
- Applications are stored in a shared database rather than separated by user accounts.
- Search and status filtering are performed on the frontend.
- Automated unit and integration test suites are not yet implemented.
- The backend uses a free hosting service that may take time to respond after inactivity.

## Future Enhancements

- User authentication and personal dashboards.
- Automated testing.
- Application reminders and interview scheduling.
- Data visualization and analytics.
- Export applications to CSV or PDF.

## Author

**Vishakha Zore**

MCA Student | Indira College of Engineering and Management

GitHub: https://github.com/VishakhaZ11
