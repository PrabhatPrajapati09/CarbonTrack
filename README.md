# 🌱 CarbonTrack

CarbonTrack is a full-stack MERN application designed to help users measure, monitor, and reduce their carbon footprint through personalized environmental assessments, sustainability insights, and historical impact tracking.

The platform collects lifestyle information through a structured carbon assessment survey, calculates estimated carbon emissions, provides actionable recommendations for reducing environmental impact, and visualizes user progress through analytics and historical records.

---

## 🚀 Features

### 🔐 User Authentication

* User Registration
* Secure Login
* JWT-based Authentication
* Protected Routes
* Persistent User Sessions

### 📊 Carbon Footprint Assessment

* Multi-step environmental questionnaire
* Energy consumption analysis
* Transportation impact evaluation
* Dietary footprint calculation
* Lifestyle and consumption assessment
* Waste management evaluation

### 📈 Carbon Impact Calculation

* Automatic carbon footprint estimation
* Category-wise emission breakdown
* Green Score generation
* Monthly CO₂ impact analysis

### 📉 Analytics & Visualization

* CO₂ Trend Tracking
* Green Score Trend Tracking
* Historical Assessment Records
* Category-wise Emission Analysis
* Interactive Charts and Graphs

### 💡 Personalized Recommendations

* Dynamic sustainability suggestions
* Emission reduction strategies
* Positive reinforcement for eco-friendly habits
* Customized improvement plans based on user responses

### 📚 Activity History

* View previous assessments
* Track progress over time
* Analyze historical carbon footprints
* Review previous recommendations
* Detailed activity logs

---

## 🛠️ Technology Stack

### Frontend

* React.js
* React Router DOM
* Tailwind CSS
* Axios
* Recharts

### Backend

* Node.js
* Express.js
* JWT Authentication
* bcryptjs

### Database

* MongoDB
* Mongoose

---

## 📂 Project Structure

```
CarbonTrack
│
├── client
│   ├── src
│   │   ├── components
│   │   ├── pages
│   │   ├── context
│   │   ├── services
│   │   ├── utils
│   │   └── App.jsx
│
├── server
│   ├── controllers
│   ├── models
│   ├── routes
│   ├── middleware
│   ├── utils
│   ├── config
│   └── server.js
│
└── README.md
```

---

## ⚙️ Installation

### Clone Repository

```bash
git clone https://github.com/yourusername/carbontrack.git
cd carbontrack
```

### Install Frontend Dependencies

```bash
cd client
npm install
```

### Install Backend Dependencies

```bash
cd ../server
npm install
```

---

## 🔑 Environment Variables

Create a `.env` file inside the server directory:

```env
PORT=5000

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_jwt_secret
```

---

## ▶️ Running the Application

### Start Backend

```bash
cd server
npm run server
```

### Start Frontend

```bash
cd client
npm run dev
```

Frontend:

```
http://localhost:5173
```

Backend:

```
http://localhost:5000
```

---

## 🔌 API Endpoints

### Authentication

#### Register User

```
POST /api/auth/signup
```

#### Login User

```
POST /api/auth/login
```

---

### Activities

#### Save Assessment

```
POST /api/activities/save
```

#### Get User Activities

```
GET /api/activities/get
```

#### Get User History

```
GET /api/activities/history
```

---

## 📊 Carbon Assessment Categories

### Energy & Home

* Home type
* Home size
* Electricity consumption
* Air conditioner usage
* Cooking fuel

### Transportation

* Commute mode
* Daily travel distance
* Fuel type
* Flight frequency

### Diet

* Diet type
* Meat consumption frequency
* Protein source

### Lifestyle

* Clothing purchases
* Online shopping habits
* Recycling habits
* Screen time

### Waste & Water

* Waste segregation
* Composting habits
* Water consumption

---

## 🎯 Objectives

* Increase environmental awareness.
* Help users understand their carbon footprint.
* Encourage sustainable lifestyle choices.
* Provide actionable carbon reduction strategies.
* Track long-term environmental impact.

---

## 🔒 Security Features

* Password Hashing using bcryptjs
* JWT Authentication
* Protected API Routes
* Secure User Session Management
* Input Validation

---

## 📈 Future Enhancements

* Community Sustainability Feed
* Social Challenges & Rewards
* Carbon Offset Marketplace
* AI-Based Sustainability Recommendations
* Monthly Environmental Reports
* Mobile Application Support
* Carbon Footprint Comparison Dashboard
* Gamification & Achievement System

---

## 👨‍💻 Author

Developed as a sustainability-focused MERN Stack project to help individuals understand, track, and reduce their environmental impact through data-driven insights and actionable recommendations.

---

## 📄 License

This project is intended for educational and research purposes.
