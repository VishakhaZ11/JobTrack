# JobTrack – Job Application Tracker

A MERN stack web application that helps job seekers organize, track, and manage their job applications in one place.

JobTrack provides a centralized dashboard where users can record job applications, monitor their application status, update details, and search through their application history.

## 1. Problem Statement

Job seekers often apply to multiple companies and find it difficult to remember application details, interview schedules, and application statuses.

JobTrack addresses this problem by providing a simple application management system that keeps job-related information organized and easily accessible.

## 2. Features

- **Dashboard:** View total applications, interviews, and offers.
- **Add Applications:** Record company name, job role, location, job type, application date, salary, job link, status, and notes.
- **Edit Applications:** Update previously saved application details.
- **Delete Applications:** Remove applications that are no longer needed.
- **Search:** Search applications by company name, job role, or location.
- **Status Filtering:** Filter applications by Applied, Assessment, Interview, Selected, or Rejected.
- **Database Integration:** Store application records in MongoDB Atlas.
- **Validation:** Validate required fields and job links before submission.
- **Error Handling:** Display appropriate error and success messages.
- **Responsive UI:** Dashboard layout adapts to smaller screens.

## 3. Technologies Used

| Technology | Purpose |
|---|---|
| MongoDB Atlas | Cloud database |
| Express.js | Backend API framework |
| React.js | Frontend user interface |
| Node.js | Backend runtime |
| Mongoose | MongoDB object modelling |
| Axios | HTTP requests between frontend and backend |
| Vite | Frontend development and build tool |
| CSS | Styling and responsive layout |
| Code0 | AI-assisted development |

## 4. Application Architecture

JobTrack follows a client-server architecture.

```text
                  JobTrack
                     |
          +----------+----------+
          |                     |
      React.js              Express.js
      Frontend               Backend
          |                     |
          |                  REST APIs
          |                     |
        Axios  ------------> Node.js
                                |
                             Mongoose
                                |
                          MongoDB Atlas
```

### Project Structure

```text
JobTrack/
│
├── client/
│   ├── public/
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
│   ├── .env
│   ├── server.js
│   └── package.json
│
└── README.md
```

## 5. Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB Atlas account
- Git
- Visual Studio Code

### Step 1: Clone the Repository

```bash
git clone https://github.com/VishakhaZ11/JobTrack.git
cd JobTrack
```

### Step 2: Set Up the Backend

Navigate to the server directory:

```bash
cd server
npm install
```

Create a `.env` file inside the `server` folder.

Add the following configuration:

```env
PORT=5000
MONGO_URI=your_mongodb_atlas_connection_string
```

Replace the MongoDB URI with your own Atlas connection string. Never commit your `.env` file or expose database credentials publicly.

Start the backend:

```bash
npm run dev
```

The backend runs at:

```text
http://localhost:5000
```

### Step 3: Set Up the Frontend

Open another terminal and navigate to the client directory:

```bash
cd client
npm install
```

Start the React development server:

```bash
npm run dev
```

Open the URL displayed by Vite, usually:

```text
http://localhost:5173
```

## 6. API Endpoints

Base URL:

```text
http://localhost:5000/api/applications
```

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Retrieve all applications |
| POST | `/` | Add a new application |
| PUT | `/:id` | Update an existing application |
| DELETE | `/:id` | Delete an application |

### Application Data

Each application can contain:

- Company name
- Job role
- Location
- Job type
- Application status
- Application date
- Salary
- Job link
- Notes

## 7. Testing and Debugging

The major application workflows were manually tested during development.

| Test | Expected Result |
|---|---|
| Fetch applications | Existing records are displayed |
| Add application | New record is saved in MongoDB |
| Edit application | Updated details are reflected |
| Delete application | Selected record is removed |
| Search | Matching records are displayed |
| Status filtering | Records are filtered by status |
| Required field validation | Empty required fields are rejected |
| Job link validation | Invalid links are rejected |
| Database/API error | Appropriate error message is displayed |

The CRUD operations were also verified against the MongoDB Atlas database.

## 8. AI Development Experience – Code0

Code0 VS Code Extension was used as an AI-assisted development tool during the development of JobTrack.

The following activities describe how it was used:

### Activity 1: Repository Understanding

- **Task:** Analyze the existing project structure and understand the frontend and backend implementation.
- **How Code0 helped:** Assisted in reviewing the repository structure, identifying important files, and understanding the existing setup.
- **Independent verification:** Reviewed the project files and checked the application structure in VS Code.
- **Outcome:** Improved understanding of the MERN project architecture.

### Activity 2: React Component Development

- **Task:** Assist with the development and organization of the dashboard interface.
- **How Code0 helped:** Assisted in generating and reviewing React component code.
- **Independent verification:** Ran the frontend and checked the dashboard layout and functionality in the browser.
- **Outcome:** Helped understand React component structure and UI implementation.

### Activity 3: Frontend Debugging and Refactoring

- **Task:** Review frontend code and identify implementation issues.
- **How Code0 helped:** Assisted in analyzing and modifying React and CSS code.
- **Independent verification:** Compared the changes with the working implementation and tested the interface. Changes that introduced regressions were not retained.
- **Outcome:** Reinforced the importance of reviewing AI-generated code and testing changes before accepting them.

### Activity 4: Feature Integration and Testing

- **Task:** Review the implementation of application management features.
- **How Code0 helped:** Supported code analysis and development during the implementation process.
- **Independent verification:** Tested adding, editing, deleting, searching, and filtering applications through the browser and checked database updates.
- **Outcome:** Helped validate the application workflows and understand the frontend-backend interaction.

**Reflection:** Code0 was used as a development assistant rather than a replacement for independent implementation and testing. All important functionality was checked in the running application.


## 9. Known Limitations

- User authentication and individual user accounts are not currently implemented.
- The application is intended for individual job application tracking rather than multi-user access.
- Search and status filtering are performed on the applications currently fetched by the frontend.
- Automated test suites have not yet been added; the major workflows were manually tested.
- A live deployment is not currently included.

## 10. Future Enhancements

- User registration and login.
- Interview date reminders.
- Dashboard analytics and application statistics.
- Pagination for large application lists.
- Export application records to CSV or PDF.
- Live deployment.

## 11. Author

**Vishakha Zore**

MCA Student | Indira College of Engineering and Management

GitHub: [VishakhaZ11](https://github.com/VishakhaZ11)

---

**Project:** JobTrack – Job Application Tracker

**Developed using:** MongoDB, Express.js, React.js and Node.js.
