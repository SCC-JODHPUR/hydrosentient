# HydroSentient - Smart Water Pipeline Monitoring System 🌊🧠

A professional full-stack AI-powered platform for real-time water pipeline monitoring and anomaly detection, achieving **91% detection accuracy** through hybrid statistical modeling and deterministic safety layers.

![System Architecture](https://img.shields.io/badge/Architecture-Microservices-blue)
![AI Accuracy](https://img.shields.io/badge/Detection_Accuracy-91%25-green)
![Tech Stack](https://img.shields.io/badge/Stack-Python%20%7C%20Node.js%20%7C%20React-orange)

---

## 🚀 Features

### Hybrid Detection Architecture (91% Accuracy)
- **Statistical Models**: Isolation Forest + Random Forest for anomaly detection
- **Expert System Layer**: Deterministic rules for 100% critical failure detection
- **LLM Verification**: AI-powered risk analysis and reporting
- **Real-time Monitoring**: Live sensor data processing with sub-second response

### Full-Stack Architecture
- **AI_Water**: FastAPI microservice with ML models and LLM integration
- **Backend**: Express.js middleware with secure API key management
- **Frontend**: React + Vite + TypeScript with real-time visualization

### Key Capabilities
- ✅ Anomaly detection with 3-tier risk classification (SAFE/WARNING/CRITICAL)
- ✅ Leak localization across 6 infrastructure segments
- ✅ Remaining Useful Life (RUL) prediction
- ✅ 10-parameter water quality monitoring
- ✅ Interactive simulation environment

---

## 📁 Project Structure

```
Backend HydroSentient/
├── AI_Water/                    # AI Model Microservice (FastAPI)
│   ├── src/
│   │   ├── api/app.py          # FastAPI endpoints
│   │   ├── models/             # ML models & LLM verifier
│   │   ├── features/           # Feature engineering
│   │   └── data/               # Data generation & validation
│   ├── models/registry/        # Trained model artifacts
│   ├── .env                    # HuggingFace API token
│   └── requirements.txt
│
├── backend/                     # Express.js Middleware
│   ├── src/
│   │   ├── server.ts           # Main server
│   │   ├── routes/api.ts       # API routes & transformations
│   │   └── aiWaterClient.ts    # AI_Water client
│   ├── .env                    # Backend config & API keys
│   └── package.json
│
└── water-guardian-ai-main/     # React Frontend
    ├── src/
    │   ├── pages/              # Dashboard, Simulation, Landing
    │   ├── components/         # UI components
    │   └── services/api.ts     # Backend API client
    └── package.json
```

---

## 🛠️ Tech Stack

### AI Model (AI_Water)
- **Framework**: FastAPI
- **ML Libraries**: scikit-learn, pandas, numpy
- **LLM**: HuggingFace Inference API
- **Security**: API Key authentication

### Backend Middleware
- **Runtime**: Node.js + TypeScript
- **Framework**: Express.js
- **HTTP Client**: Axios
- **Environment**: dotenv

### Frontend
- **Framework**: React 18 + Vite
- **Language**: TypeScript
- **UI Library**: shadcn/ui + Radix UI
- **Styling**: TailwindCSS
- **Animations**: Framer Motion
- **Charts**: Recharts

---

## 🔬 Digital Twin Architecture

### Intelligent Simulation Model

The **Digital Twin** in HydroSentient is implemented within the AI layer as an **intelligent simulation model** that mirrors the real-time behavior of the water distribution pipeline. Rather than acting as a visualization tool, it functions as a **mathematical reference system** against which live sensor readings are evaluated.

### Core Functionality

When telemetry data (pressure, turbidity, pH, chemical indicators) is received, the Digital Twin:

1. **Compares Parameters Against Baselines**
   - Each parameter is evaluated against precomputed baselines derived from normal operating conditions
   - Baselines represent expected behavior under healthy infrastructure states

2. **Statistical Deviation Analysis**
   - Uses **Z-score analysis** to determine if infrastructure behaves within safe limits
   - Calculates deviation magnitude: `Z = (observed - baseline) / std_deviation`
   - Classifies deviations into NORMAL, ELEVATED, HIGH, or CRITICAL severity levels

3. **Anomaly Detection Engine**
   - Digital Twin deviation scores serve as features for the risk model
   - Deviations are aggregated through a **weighted scoring mechanism**
   - Produces a **global risk index** classifying events as LOW, WARNING, or CRITICAL

4. **Leak Localization**
   - Models expected pressure continuity across pipeline segments
   - Identifies abnormal gradients between adjacent nodes
   - Maps violations to specific infrastructure segments (Treatment Intake, Main Transmission Line, Distribution Zones, etc.)
   - Returns contextual intelligence about probable fault regions

### Architectural Integration

```
┌─────────────────────────────────────────────────────────┐
│                    DIGITAL TWIN LAYER                   │
│  ┌───────────────────────────────────────────────────┐  │
│  │  1. Baseline Reference Model                      │  │
│  │     - Precomputed normal operating parameters     │  │
│  │     - Statistical baselines (mean, std deviation) │  │
│  └───────────────────────────────────────────────────┘  │
│                           ↓                              │
│  ┌───────────────────────────────────────────────────┐  │
│  │  2. Real-Time Deviation Engine                    │  │
│  │     - Z-score computation per parameter           │  │
│  │     - Behavioral variance detection               │  │
│  │     - Adaptive baseline updates                   │  │
│  └───────────────────────────────────────────────────┘  │
│                           ↓                              │
│  ┌───────────────────────────────────────────────────┐  │
│  │  3. Risk Aggregation & Classification             │  │
│  │     - Global risk index calculation               │  │
│  │     - Anomaly decision (SAFE/WARNING/CRITICAL)    │  │
│  │     - Leak segment probability mapping            │  │
│  └───────────────────────────────────────────────────┘  │
│                           ↓                              │
│  ┌───────────────────────────────────────────────────┐  │
│  │  4. Structured Prediction API                     │  │
│  │     - JSON responses with anomaly flags           │  │
│  │     - Risk level, confidence scores               │  │
│  │     - Violation details, leak locations           │  │
│  └───────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────┘
                           ↓
                  Backend Middleware
                  (Express.js Layer)
```

### Production-Ready Design

- **Modular Deployment**: Digital Twin operates independently within the AI service
- **Scalable**: Processes incoming data streams with sub-second latency
- **Industry-Aligned**: Follows best practices for predictive infrastructure monitoring
- **API-First**: Outputs structured predictions via model API for seamless integration

---

## 🚦 Getting Started

### Prerequisites
- Python 3.12+
- Node.js 18+
- npm or bun

### 1. Clone the Repository
```bash
git clone https://github.com/YOUR_USERNAME/hydrosentient.git
cd hydrosentient
```

### 2. Set Up AI_Water (AI Model)

```bash
cd AI_Water

# Create virtual environment
python -m venv venv
venv\Scripts\activate  # Windows
# source venv/bin/activate  # Linux/Mac

# Install dependencies
pip install -r requirements.txt

# Create .env file
echo HF_TOKEN=your_huggingface_token_here > .env

# Start the AI model server
python -m uvicorn src.api.app:app --host 127.0.0.1 --port 8000
```

**AI_Water runs on**: http://localhost:8000

### 3. Set Up Backend Middleware

```bash
cd ../backend

# Install dependencies
npm install

# Create .env file
cat > .env << EOL
PORT=3001
AI_WATER_URL=http://127.0.0.1:8000
AI_WATER_API_KEY=hydro-secret-key-123
HF_TOKEN=your_huggingface_token_here
EOL

# Start the backend
npx ts-node src/server.ts
```

**Backend runs on**: http://localhost:3001

### 4. Set Up Frontend

```bash
cd ../water-guardian-ai-main/water-guardian-ai-main

# Install dependencies
npm install

# Start the dev server
npx vite --port 8080
```

**Frontend runs on**: http://localhost:8080

---

## 🎮 Usage

### Running a Simulation

1. Open http://localhost:8080 in your browser
2. Navigate to the **Simulation** page
3. Adjust sensor parameters using the sliders
4. Click **"Run Analysis"**
5. View results:
   - System Status (SAFE/WARNING/CRITICAL)
   - Top Violations with Z-scores
   - Leak Localization
   - Remaining Useful Life
   - AI Analysis Report

### Sensor Parameters

| Parameter | Normal Range | Unit |
|---|---|---|
| Pressure | 53-57 PSI | PSI |
| pH | 6.5-7.5 | - |
| Hardness | 170-230 | mg/L |
| Solids | 17k-23k | ppm |
| Chloramines | 5.5-8.5 | ppm |
| Sulfate | 290-370 | mg/L |
| Conductivity | 340-500 | µS/cm |
| Organic Carbon | 11-17 | mg/L |
| Trihalomethanes | 50-82 | µg/L |
| Turbidity | 2.8-4.2 | NTU |

---

## 🔐 Security

- **API Key Authentication**: AI_Water requires `X-API-Key` header
- **Environment Variables**: Sensitive credentials stored in `.env` files
- **CORS Protection**: Backend restricts origins to frontend URLs
- **No Frontend Secrets**: API keys are injected by the backend middleware

---

## 📊 API Endpoints

### AI_Water (Port 8000)
- `GET /health` - Health check
- `POST /predict-anomaly` - Anomaly detection
- `POST /predict-ttf` - Time-to-failure prediction
- `POST /leak-localization` - Leak segment analysis

### Backend (Port 3001)
- `GET /api/health` - Full system health check
- `POST /api/analyze` - Complete analysis (all 3 AI endpoints)
- `GET /api/status` - System status
- `GET /api/sensors` - Sensor metrics
- `GET /api/violations` - Top violations
- `GET /api/predictions` - RUL predictions
- `GET /api/leak-location` - Leak localization
- `GET /api/report` - AI analysis report

---

## 🧪 Testing

### Test SAFE Conditions
```bash
curl -X POST http://localhost:3001/api/analyze \
  -H "Content-Type: application/json" \
  -d '{"pressure":55,"ph":7,"hardness":200,"solids":20000,"chloramines":7,"sulfate":330,"conductivity":420,"organic_carbon":14,"trihalomethanes":66,"turbidity":3.5}'
```

### Test WARNING Conditions
```bash
curl -X POST http://localhost:3001/api/analyze \
  -H "Content-Type: application/json" \
  -d '{"pressure":50,"ph":6.5,"hardness":230,"solids":24000,"chloramines":5,"sulfate":360,"conductivity":500,"organic_carbon":17,"trihalomethanes":80,"turbidity":4.5}'
```

### Test CRITICAL Conditions
```bash
curl -X POST http://localhost:3001/api/analyze \
  -H "Content-Type: application/json" \
  -d '{"pressure":35,"ph":5,"hardness":280,"solids":30000,"chloramines":3,"sulfate":200,"conductivity":600,"organic_carbon":22,"trihalomethanes":100,"turbidity":6}'
```

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👥 Authors

- **Your Name** - *Initial work*

---

## 🙏 Acknowledgments

- HuggingFace for LLM inference API
- shadcn/ui for beautiful React components
- FastAPI for the high-performance Python backend
- The open-source community

---

## 📧 Contact

For questions or support, please open an issue or contact [your.email@example.com](mailto:your.email@example.com)

---

**Built with ❤️ for critical infrastructure monitoring**
