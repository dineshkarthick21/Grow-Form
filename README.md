# **GrowFarm** 🌾
<img src="https://github.com/user-attachments/assets/68244cdd-d6f8-4625-b720-71bc1e4a886a" alt="GrowFarm Logo" width="2000"> 

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node.js Version](https://img.shields.io/badge/node-%3E%3D14.0.0-brightgreen)](https://nodejs.org/)
[![React Version](https://img.shields.io/badge/react-18.0.0-blue)](https://reactjs.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-4.4+-green)](https://www.mongodb.com/)
[![Python](https://img.shields.io/badge/Python-3.8+-blue)](https://www.python.org/)

## 💥 Introduction

**GrowFarm** is a comprehensive digital agriculture platform designed to revolutionize farming practices in India. This integrated portal provides farmers with a centralized ecosystem for accessing critical agricultural information, government schemes, APMC market data, and AI-powered smart farming tools.

### 🎯 Problem Statement

Farmers traditionally face numerous challenges:
- Navigating multiple platforms for different services (schemes, land records, market prices)
- Lack of personalized crop recommendations based on soil and weather conditions
- Limited access to real-time weather alerts and disease detection
- Complex processes for loan applications, insurance claims, and scheme enrollments
- Difficulty tracking APMC billing history and market trends

### ✨ Our Solution

GrowFarm addresses these challenges by providing:
- **Unified Digital Identity**: Every farmer receives a unique Farmer ID linking all agricultural activities
- **Centralized Information Hub**: Single platform for schemes, land details, APMC history, loans, and insurance
- **AI-Powered Smart Farming**: Machine learning models for crop recommendations, disease detection, yield prediction, and weather forecasting
- **Real-time Alerts**: Weather updates, scheme notifications, and market price changes
- **Multi-platform Access**: Web portal, Android app, and SMS notifications via Twilio

### 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        Client Layer                          │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │ React Web App│  │ Android App  │  │ SMS Service  │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
└─────────────────────────────────────────────────────────────┘
                           │
┌─────────────────────────────────────────────────────────────┐
│                      API Gateway Layer                       │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │ Express API  │  │ FastAPI      │  │ Socket.io    │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
└─────────────────────────────────────────────────────────────┘
                           │
┌─────────────────────────────────────────────────────────────┐
│                     Business Logic Layer                     │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │ Controllers  │  │ ML Models    │  │ Services     │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
└─────────────────────────────────────────────────────────────┘
                           │
┌─────────────────────────────────────────────────────────────┐
│                       Data Layer                             │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │ MongoDB      │  │ External APIs│  │ File Storage │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
└─────────────────────────────────────────────────────────────┘
```

---

## 💡 Why GrowFarm?

### 📊 Impact & Vision

- **Empowerment**: Providing farmers with data-driven insights for better decision-making
- **Accessibility**: Breaking down information barriers through multi-lingual, multi-platform support
- **Efficiency**: Reducing time spent navigating bureaucratic processes
- **Sustainability**: Promoting eco-friendly farming through smart recommendations
- **Financial Inclusion**: Simplifying access to loans, insurance, and subsidies

---

## 🚀 Technologies Used  

### 🧠 Machine Learning & AI  
| Technology | Description |
|------------|-------------|
| ![XGBoost](https://img.shields.io/badge/XGBoost-EB5B3C?style=for-the-badge&logo=xgboost&logoColor=white) | Extreme Gradient Boosting for optimized ML models |
| ![Mask R-CNN](https://img.shields.io/badge/Mask%20R--CNN-252525?style=for-the-badge) | Instance segmentation for crop disease detection |
| ![RAG](https://img.shields.io/badge/RAG-FF9900?style=for-the-badge) | Retrieval-Augmented Generation for enhanced AI responses |
| ![Hugging Face](https://img.shields.io/badge/Huggingface-FFCC00?style=for-the-badge&logo=huggingface&logoColor=white) | Pre-trained NLP models & transformers |
| ![LangChain](https://img.shields.io/badge/LangChain-02569B?style=for-the-badge) | Framework for developing LLM-powered applications |
| ![TensorFlow](https://img.shields.io/badge/TensorFlow-FF6F00?style=for-the-badge&logo=tensorflow&logoColor=white) | Deep learning framework for neural networks |
| ![PyTorch](https://img.shields.io/badge/PyTorch-EE4C2C?style=for-the-badge&logo=pytorch&logoColor=white) | Plant disease detection models |

---

### 🌍 Backend Technologies  
| Technology | Description |
|------------|-------------|
| ![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=node.js&logoColor=white) | Backend JavaScript runtime environment |
| ![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white) | Web application framework for Node.js |
| ![FastAPI](https://img.shields.io/badge/FastAPI-009688?style=for-the-badge&logo=fastapi&logoColor=white) | High-performance Python web framework for ML APIs |
| ![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white) | NoSQL database for scalable storage |
| ![Socket.io](https://img.shields.io/badge/Socket.io-010101?style=for-the-badge&logo=socket.io&logoColor=white) | Real-time bidirectional event-based communication |
| ![Twilio API](https://img.shields.io/badge/Twilio-F22F46?style=for-the-badge&logo=twilio&logoColor=white) | SMS & communication integration |

---

### 🎨 Frontend Technologies  
| Technology | Description |
|------------|-------------|
| ![React](https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=white) | Modern UI framework for web applications |
| ![Redux](https://img.shields.io/badge/Redux-764ABC?style=for-the-badge&logo=redux&logoColor=white) | State management library |
| ![Material-UI](https://img.shields.io/badge/Material--UI-0081CB?style=for-the-badge&logo=material-ui&logoColor=white) | React UI component library |
| ![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white) | Utility-first CSS framework |
| ![Bootstrap](https://img.shields.io/badge/Bootstrap-563D7C?style=for-the-badge&logo=bootstrap&logoColor=white) | CSS framework for responsive design |
| ![ApexCharts](https://img.shields.io/badge/ApexCharts-FFC107?style=for-the-badge) | Modern charting library |

---

### 🌦️ External APIs & Services  
| Service | Purpose |
|---------|---------|
| ![OpenWeather API](https://img.shields.io/badge/OpenWeather-FF8000?style=for-the-badge) | Real-time weather data & forecasting |
| ![Dialogflow](https://img.shields.io/badge/Dialogflow-FF9800?style=for-the-badge&logo=dialogflow&logoColor=white) | Conversational AI chatbot |
| ![Firebase](https://img.shields.io/badge/Firebase-FFCA28?style=for-the-badge&logo=firebase&logoColor=black) | Authentication & cloud messaging |
| **ANY ROR API** | Government land records integration |
| **Aadhaar API** | Farmer identity verification |

---

### 📱 Android Technology Stack

| 🛠️ Technology | 📋 Purpose in the Farmer Portal App |
|---------------|------------------------------------|
| ⚡ **Kotlin** | Modern, null-safe language powering the mobile app |
| 🎨 **Jetpack Compose + Material 3** | Declarative UI & sleek components for every screen |
| 🧭 **Navigation Compose** | Smooth, type-safe routing (Home → Weather → Chatbot) |
| 📊 **ViewModel + StateFlow** | Lifecycle-aware reactive state management |
| 🌐 **Retrofit 2 & OkHttp 5** | Type-safe REST client for all backend services |
| 🔄 **Coroutines + WorkManager** | Async operations & scheduled alerts (weather, schemes) |
| 💾 **Room** | Local caching of APMC prices, schemes & offline data |
| 🔗 **Hilt** | Dependency injection for repositories & ViewModels |
| 🔔 **Firebase Cloud Messaging** | Push notifications for subsidies & weather alerts |
| 🤖 **TensorFlow Lite** | On-device crop disease detection & yield inference |

---

## 📁 Project Structure

```
GrowFarm/
├── client/                      # React Web Application
│   ├── public/                  # Static assets
│   │   ├── crop_image/          # Crop images database
│   │   └── imgs/                # UI images
│   ├── src/
│   │   ├── components/          # React components
│   │   │   ├── Admin/           # Admin dashboard components
│   │   │   ├── AuthenticateFarmer/  # Farmer authentication
│   │   │   ├── Authentication/  # Login/Signup components
│   │   │   ├── Expert/          # Agricultural expert interface
│   │   │   └── Navbar/          # Navigation components
│   │   ├── assets/              # Images, fonts, icons
│   │   ├── App.js               # Root component
│   │   └── index.js             # Entry point
│   └── package.json             # Frontend dependencies
│
├── server/                      # Express.js Backend
│   ├── config/                  # Configuration files
│   │   ├── mongoose.js          # MongoDB connection
│   │   └── chat_sockets.js      # Socket.io configuration
│   ├── controllers/             # Business logic
│   │   ├── farmer_controller.js # Farmer operations
│   │   ├── admin_controller.js  # Admin operations
│   │   ├── scheme_controller.js # Schemes management
│   │   └── APMC_controller.js   # Market operations
│   ├── models/                  # MongoDB schemas
│   │   ├── farmer_info.js       # Farmer profile model
│   │   ├── farm.js              # Farm details model
│   │   └── scheme_details.js    # Schemes model
│   ├── routes/                  # API endpoints
│   │   ├── farmer/              # Farmer routes
│   │   ├── admin/               # Admin routes
│   │   └── scheme/              # Scheme routes
│   ├── index.js                 # Server entry point
│   └── package.json             # Backend dependencies
│
├── ML FAST API/                 # FastAPI ML Service
│   ├── main.py                  # FastAPI application
│   ├── requirements.txt         # Python dependencies
│   ├── utils/                   # ML utilities
│   │   ├── model.py             # Crop recommendation model
│   │   ├── disease.py           # Disease detection model
│   │   └── fertilizer.py        # Fertilizer recommendation
│   ├── Data/                    # Training datasets
│   │   ├── crop_recommendation.csv
│   │   ├── FertilizerData.csv
│   │   └── GUJARAT.csv
│   └── Pickle/                  # Trained model files
│       └── Plant_Diseas.pth     # PyTorch disease model
│
└── App/                         # Android Application (Kotlin)
    ├── app/
    │   ├── src/main/            # Android source code
    │   └── build.gradle         # App-level Gradle config
    └── build.gradle             # Project-level Gradle config
```

---

## 🛠️ Local Development

### Prerequisites

Ensure you have the following installed:
- ✅ **Git** (for cloning the repository)
- ✅ **Node.js** v14+ and **npm** (for frontend and backend)
- ✅ **Python** 3.8+ (for ML FastAPI service)
- ✅ **MongoDB** 4.4+ (database)
- ✅ **Android Studio** (optional, for mobile app development)

---

### 🚀 Quick Start

**1️⃣ Clone the Repository**

```bash
git clone https://github.com/dineshkarthick21/Grow-Form.git
cd GrowFarm
```

---

**2️⃣ Setup MongoDB**

1. Install MongoDB locally or use [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) (cloud)
2. Create a database named `growfarm`
3. Note your connection string (e.g., `mongodb://localhost:27017/growfarm`)

---

**3️⃣ Setup Environment Variables**

Create `.env` files in the respective directories:

**Server Environment (`server/.env`)**
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/growfarm
JWT_SECRET=your_jwt_secret_key_here
TWILIO_ACCOUNT_SID=your_twilio_account_sid
TWILIO_AUTH_TOKEN=your_twilio_auth_token
TWILIO_PHONE_NUMBER=your_twilio_phone_number
OPENWEATHER_API_KEY=your_openweather_api_key
NODE_ENV=development
```

**Client Environment (`client/.env`)**
```env
REACT_APP_API_URL=http://localhost:5000
REACT_APP_SOCKET_URL=http://localhost:5000
REACT_APP_ML_API_URL=http://localhost:8000
REACT_APP_FIREBASE_API_KEY=your_firebase_api_key
REACT_APP_FIREBASE_AUTH_DOMAIN=your_firebase_auth_domain
REACT_APP_FIREBASE_PROJECT_ID=your_firebase_project_id
```

**FastAPI Environment (`ML FAST API/.env`)**
```env
MONGODB_URI=mongodb://localhost:27017/growfarm
MODEL_PATH=./Pickle/Plant_Diseas.pth
```

---

**4️⃣ Install Dependencies**

**Client Setup**
```bash
cd client
npm install
```

**Server Setup**
```bash
cd server
npm install
```

**FastAPI Setup (ML Service)**
```bash
cd "ML FAST API"
pip install -r requirements.txt
```

---

**5️⃣ Start Development Servers**

Open **3 separate terminals** for each service:

**Terminal 1 - React Frontend**
```bash
cd client
npm start
```
🌐 Client runs on: **http://localhost:3000**

**Terminal 2 - Express Backend**
```bash
cd server
npm start
```
🌐 Server runs on: **http://localhost:5000**

**Terminal 3 - FastAPI ML Service**
```bash
cd "ML FAST API"
uvicorn main:app --host 0.0.0.0 --port 8000 --reload
```
🌐 FastAPI runs on: **http://localhost:8000**  
📖 API Docs: **http://localhost:8000/docs**

---

**6️⃣ Create Demo Data (Optional)**

Populate the database with sample data:

```bash
cd server
node create_admin.js
node create_demo_farmer.js
node create_demo_expert.js
node create_demo_trader.js
```

---

### 📱 Android App Setup

1. Open the `App/` directory in **Android Studio**
2. Sync Gradle files
3. Update `API_BASE_URL` in `app/src/main/res/values/strings.xml`
4. Build and run on emulator or physical device

---

## 🚜 Key Features of GrowFarm  

### 👤 Digital Farmer Profile  
- Every farmer gets a **unique Farmer ID** after registration.  
- The **Farmer ID** helps in tracking:  
  - 🌱 **Farm Information**  
  - 📜 **Eligible Schemes**  
  - 📝 **Scheme Application History**  
  - 💰 **Billing & Loan History**  
  - 🛡️ **Insurance Records**  

---

### 🌾 Smart Farming (Crop Recommendation System)  
- Farmers receive **crop recommendations** based on:  
  - 🧪 **Soil Parameters** (Nitrogen, Phosphorus, Potassium levels)  
  - 🌦️ **Weather Conditions**  
  - 📍 **Geographic Location**
  - 📊 **Historical Yield Data**

---

### 🦠 Crop Disease Detection
- **AI-powered image recognition** to identify crop diseases
- 📸 **Upload crop images** for instant diagnosis
- 🩺 **Treatment recommendations** for detected diseases
- 📈 **Disease outbreak tracking** and alerts

---

### 🌦️ Weather Broadcast & Alerts  
- **Real-time weather updates** to help farmers plan their agricultural activities.  
- 🚨 **Bad weather alerts** to protect crops and prevent losses.  
- 📅 **7-day weather forecasts**
- 🌡️ **Temperature, humidity, and rainfall predictions**

---

### 📢 Alerts & Updates on New Schemes & Subsidies  
- 📜 **Timely notifications** about government schemes & financial aid.  
- 🚀 Helps farmers take advantage of available **subsidies & benefits**.  
- 🔔 **Push notifications** via web, mobile app, and SMS

---

### 🏛️ Schemes Application & Tracking  
- Farmers can **browse and apply** for schemes directly on the platform.  
- 🔄 **Real-time tracking** of application status.  
- 📋 **Document upload** support for scheme applications
- ✅ **Eligibility checker** based on farmer profile

---

### 🧾 APMC Billing History  
- 📊 **Digital billing system** for tracking sales & payments.  
- ✅ Ensures **transparency & accountability** in transactions.  
- 📈 Helps in maintaining **organized financial records**.  
- 💳 **Generate digital invoices** and download PDFs

---

### 🌍 Farm Information Integration  
- Farmers can **verify Aadhaar details** to access their farm data.  
- 🖥️ Direct integration with **ANY ROR (Record of Rights)** system.  
- 🔗 All farm-related details in **one unified portal**—no need for multiple logins.  
- 📍 **GPS-based farm mapping**

---

### 💬 Expert Consultation
- 🤝 **Connect with agricultural experts** for personalized advice
- 💬 **Real-time chat support** via Socket.io
- 📞 **Schedule video consultations**
- 📚 **Access knowledge base** of farming best practices

---

### 📊 Analytics Dashboard
- 📈 **Track crop yields** over time
- 💰 **Financial analytics** for income and expenses
- 🌾 **Compare performance** with neighboring farms
- 📉 **Market price trends** and predictions

---

## 🎬 Demo & Screenshots

### Farmer's Registration Form
![Registration](https://user-images.githubusercontent.com/83646676/227987002-147bcf12-5d1a-431a-bad8-9f1df7049864.png)

### Farmer's Profile Page
![FPP](https://user-images.githubusercontent.com/83646676/227987187-29cc2ca0-8526-45dd-bb5e-085bd5932287.png)

### GrowFarm Mobile App 
![image](https://github.com/user-attachments/assets/af5dc674-4637-4097-994f-3966f5e7c508)

### Hourly Weather Forecast
![HWF](https://user-images.githubusercontent.com/83646676/227987425-616763f5-ade8-47fe-8a37-9eea8f0ea92d.png)

### APMC Billing History at Farmer Side
![APMC](https://user-images.githubusercontent.com/83646676/227987902-e30ed926-316c-4a10-90c5-65f7f5bbd97c.png)

### Dashboard to Analysis Category Wise Registered Farmers 
![dacwrf](https://user-images.githubusercontent.com/83646676/227988066-48f01abe-9ddc-4ad9-8c24-87fbfd22fc5d.png)

### Find Farmer Functionality 
![FFf](https://user-images.githubusercontent.com/83646676/227988262-3f58415e-3628-4559-8146-cea0f4eeee58.png)

### Admin Side Scheme Dashboard
![Assd](https://user-images.githubusercontent.com/83646676/227988511-97d3a365-4898-4f94-8bba-555c247a8a40.png)

### Analysis Dashboard for Particular Scheme 
![adfps](https://user-images.githubusercontent.com/83646676/227989156-eaf1e61a-bb40-4dbf-9590-ac39c10ce2b7.png)

### District Wise Soil Analysis 
![DWSA](https://user-images.githubusercontent.com/83646676/227989307-62233f61-dea6-4766-baa7-902c2d74a4c2.png)

### Crop Wise Area Production and Yield Analysis 
![CWAPAYA](https://user-images.githubusercontent.com/83646676/227989974-7d4abb1a-8cb1-4c44-afdf-573b84691caa.png)

### Trader Side Digital Bill Generator 
![TSDBG](https://user-images.githubusercontent.com/83646676/227990534-78b3f3ce-5795-4f1b-a3c9-02c9de0826b7.png)

### Digital Billing History
![Dhh](https://user-images.githubusercontent.com/83646676/227990730-0ec07b40-c74e-455f-9637-d7ac4406fbf8.png)

---

## 📐 System Design

### 🧾 Class Diagram
![Class diagram](https://user-images.githubusercontent.com/83646676/227933827-aa99f4fa-dd6e-4195-9757-63b6fdb0257c.png)

### 🧾 ER Diagram of Farmer Portal
![Farmer portal ER Diagram](https://user-images.githubusercontent.com/83646676/227935603-30440d00-b4b6-417d-8726-2195d0c5ea90.png)

### 🧾 ER Diagram of Government Portal
![Government portal Er Diagram](https://user-images.githubusercontent.com/83646676/227935683-71373929-2e04-4ba3-b89a-002742eff438.png)

---

## 🔐 API Documentation

### Authentication Endpoints
```
POST   /api/auth/register          # Register new farmer
POST   /api/auth/login             # Login user
POST   /api/auth/verify-otp        # Verify OTP
GET    /api/auth/profile           # Get user profile
```

### Farmer Endpoints
```
GET    /api/farmer/:id             # Get farmer details
PUT    /api/farmer/:id             # Update farmer details
GET    /api/farmer/:id/schemes     # Get eligible schemes
POST   /api/farmer/apply-scheme    # Apply for scheme
```

### APMC Endpoints
```
GET    /api/apmc/bills             # Get billing history
POST   /api/apmc/create-bill       # Create new bill
GET    /api/apmc/prices            # Get market prices
```

### ML Endpoints (FastAPI)
```
POST   /api/ml/crop-recommendation  # Get crop recommendations
POST   /api/ml/disease-detection    # Detect crop disease
POST   /api/ml/yield-prediction     # Predict crop yield
POST   /api/ml/fertilizer-recommendation  # Get fertilizer recommendations
```

For complete API documentation, visit: http://localhost:8000/docs (when FastAPI is running)

---

## 🧪 Testing

### Run Tests

**Backend Tests**
```bash
cd server
npm test
```

**Frontend Tests**
```bash
cd client
npm test
```

**ML Model Tests**
```bash
cd "ML FAST API"
pytest tests/
```

---

## 🚀 Deployment

### Frontend Deployment (Vercel/Netlify)

1. Build the production version:
```bash
cd client
npm run build
```

2. Deploy to Vercel:
```bash
vercel --prod
```

### Backend Deployment (Heroku/Railway)

1. Create a `Procfile`:
```
web: node server/index.js
```

2. Deploy:
```bash
git push heroku main
```

### FastAPI Deployment (Docker)

1. Build Docker image:
```bash
docker build -t growfarm-ml ./ML\ FAST\ API
```

2. Run container:
```bash
docker run -p 8000:8000 growfarm-ml
```

---

## 🤝 Contributing

We welcome contributions! Please follow these steps:

1. **Fork the repository**
2. **Create a feature branch** (`git checkout -b feature/AmazingFeature`)
3. **Commit your changes** (`git commit -m 'Add some AmazingFeature'`)
4. **Push to the branch** (`git push origin feature/AmazingFeature`)
5. **Open a Pull Request**

### Coding Standards
- Use meaningful variable names
- Write comments for complex logic
- Follow ESLint and Prettier configurations
- Write unit tests for new features

---

## 📝 License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

---

## 👥 Team & Credits

### Core Contributors
- **Dinesh Karthick** - Project Lead
- **Vishvas Patel** - Backend Development
- **Neel Patel** - Full Stack Development

### Special Thanks
- All farmers who provided valuable feedback
- Agricultural experts who validated the ML models
- Open source community for amazing tools and libraries

---

## 📧 Contact & Support

- 📧 **Email**: support@growfarm.com
- 🐛 **Issues**: [GitHub Issues](https://github.com/dineshkarthick21/Grow-Form/issues)
- 💬 **Discussions**: [GitHub Discussions](https://github.com/dineshkarthick21/Grow-Form/discussions)
- 🌐 **Website**: [www.growfarm.com](https://www.growfarm.com)

---

## 🗺️ Roadmap

### Upcoming Features
- [ ] Multi-language support (Hindi, Gujarati, Tamil, etc.)
- [ ] Integration with more government APIs
- [ ] Blockchain-based land records
- [ ] AI-powered chatbot for 24/7 support
- [ ] Drone integration for crop monitoring
- [ ] Peer-to-peer farmer marketplace
- [ ] Weather-based crop insurance automation
- [ ] Integration with digital payment systems (UPI, PayTM)

---

## 📊 Project Stats

![GitHub stars](https://img.shields.io/github/stars/dineshkarthick21/Grow-Form?style=social)
![GitHub forks](https://img.shields.io/github/forks/dineshkarthick21/Grow-Form?style=social)
![GitHub issues](https://img.shields.io/github/issues/dineshkarthick21/Grow-Form)
![GitHub pull requests](https://img.shields.io/github/issues-pr/dineshkarthick21/Grow-Form)

---

## 🙏 Acknowledgments

- Thanks to all the farmers who inspired this project
- Government of India for supporting digital agriculture initiatives
- All open-source contributors and maintainers
- Agricultural universities for research collaboration

---

<div align="center">
  <h3>Made with ❤️ for Indian Farmers</h3>
  <p>Empowering Agriculture Through Technology</p>
  
  **⭐ Star this repository if you find it helpful! ⭐**
</div>
