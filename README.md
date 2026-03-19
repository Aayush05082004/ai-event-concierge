# AI Event Concierge Platform

AI Event Concierge Platform is a full-stack web application that helps users plan corporate offsites using natural language input. Users can describe their event in plain English, and the system generates a structured venue recommendation using AI. All requests and responses are stored in MongoDB, allowing users to view their search history even after refreshing the page.

--------------------------------------------------

LIVE DEMO
https://ai-event-concierge-yk0n.onrender.com

GITHUB REPOSITORY
https://github.com/Aayush05082004/ai-event-concierge

--------------------------------------------------

OVERVIEW

This project was built as part of a Full Stack Engineer Intern assignment. The goal was to create an AI-powered platform that demonstrates full-stack capabilities including frontend UI, backend API, AI integration, database persistence, and deployment.

The application allows users to:
- Describe an event in natural language
- Receive AI-generated venue suggestions
- View estimated cost and justification
- Access previous searches (persisted in database)

--------------------------------------------------

FEATURES

- Natural language event input
- AI-generated structured venue recommendations
- Includes venue name, location, cost, and justification
- Persistent search history using MongoDB
- Clean and minimal UI
- Fully deployed and accessible via live URL

--------------------------------------------------

TECH STACK

Frontend:
- EJS
- HTML
- CSS

Backend:
- Node.js
- Express.js
- TypeScript

Database:
- MongoDB Atlas
- Mongoose

AI Integration:
- Google Gemini API

Deployment:
- Render

--------------------------------------------------

HOW IT WORKS

1. User enters an event description
   Example:
   "Corporate offsite in Manali for 8 people under $3000"

2. Backend sends this input to the Gemini API

3. AI returns structured data:
   - Venue Name
   - Location
   - Estimated Cost
   - Why it fits

4. Data is stored in MongoDB

5. Frontend displays:
   - Latest suggestion
   - Previous search history

--------------------------------------------------

## PROJECT STRUCTURE

```
.
├── controllers/
│   └── eventController.ts
├── models/
│   └── EventSearch.ts
├── routes/
│   └── api.ts
├── views/
│   └── index.ejs
├── public/
│   └── style.css
├── node_modules/
├── .env
├── .env.example
├── .gitignore
├── server.ts
├── package.json
├── package-lock.json
├── tsconfig.json
├── metadata.json
└── README.md
```

--------------------------------------------------

ENVIRONMENT VARIABLES

Create a .env file in the root directory and add:

GEMINI_API_KEY=your_gemini_api_key

MONGO_URI=your_mongodb_connection_string

APP_URL="http://localhost:5000"

--------------------------------------------------

RUN LOCALLY

1. Clone the repository:
git clone https://github.com/Aayush05082004/ai-event-concierge.git

2. Navigate into the project:
cd ai-event-concierge

3. Install dependencies:
npm install

4. Start the server:
npm start

5. Open in browser:
http://localhost:5000

--------------------------------------------------

DEPLOYMENT

This project is deployed on Render.

Steps:
1. Push code to GitHub
2. Create a Web Service on Render
3. Connect repository
4. Set build command:
   npm install
5. Set start command:
   npm start
6. Add environment variables:
   GOOGLE_API_KEY, 
   MONGO_URI, 
   APP_URL 

--------------------------------------------------

SAMPLE INPUT

Corporate offsite in Manali for 8 people under $3000

--------------------------------------------------

SAMPLE OUTPUT

Venue Name: Larisa Resort, Ashwem  
Location: North Goa, India  
Estimated Cost: $1200 - $1750  
Why it fits: Provides a peaceful and suitable environment for team activities within the specified budget.

--------------------------------------------------

CHALLENGES FACED

- Ensuring consistent structured output from Gemini API
- Handling environment variables correctly
- Fixing MongoDB connection and access issues
- Debugging deployment and port configuration on Render

--------------------------------------------------

FUTURE IMPROVEMENTS

- Multiple venue suggestions
- User authentication
- Advanced filters (budget, location, duration)
- Integration with real venue APIs (Google Places)

--------------------------------------------------

AUTHOR

Aayush Shrivastava

--------------------------------------------------

LICENSE

This project is created for assessment and demonstration purposes.
