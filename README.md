TaskFlow

A task management app built with the MERN stack.


Requirements

- Node.js 18 or higher
- MongoDB running locally or a MongoDB Atlas connection string


How to Run


Backend

Go into the backend folder and install dependencies.

    cd backend
    npm install

A .env.example file is already included. Copy it and fill in your values:

    cp .env.example .env

Open the .env file and update MONGO_URI and JWT_SECRET with your actual values.

Then start the server:

    npm run dev

Backend runs at http://localhost:5000


Frontend

Go into the frontend folder and install dependencies.

    cd frontend
    npm install

A .env.example file is already included. Copy it:

    cp .env.example .env

The default VITE_API_URL points to http://localhost:5000 which is fine for local development.

Then start the dev server:

    npm run dev

Frontend runs at http://localhost:5173


Folder Structure

backend/src has these folders:
- config       database connection
- controllers  route logic
- middleware   auth, error handling, validation
- models       mongoose schemas
- routes       api routes
- services     database queries
- utils        token generator, response class, asyncHandler

frontend/src has these folders:
- api          axios setup
- components   reusable UI pieces
- context      auth context
- hooks        custom hooks
- layouts      main layout wrapper
- pages        Login, Register, Dashboard
- services     api call functions
- utils        constants


API Routes

Auth:
  POST   /api/auth/register
  POST   /api/auth/login
  GET    /api/auth/profile
  POST   /api/auth/logout

Tasks (all protected):
  GET    /api/tasks
  POST   /api/tasks
  GET    /api/tasks/:id
  PUT    /api/tasks/:id
  DELETE /api/tasks/:id
  PATCH  /api/tasks/:id/status
