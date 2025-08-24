# Route Planner - Piramal Finance Collection Tool

A comprehensive route planning application designed for Piramal Finance collection agents to optimize their field visits. The application integrates with Piramal Finance APIs to fetch customer addresses and provides intelligent route optimization using Google Maps.

## 🚀 Features

### Core Functionality
- **Address Management**: Fetch customer addresses from Piramal Finance APIs
- **Route Optimization**: Calculate optimal routes for multiple destinations
- **Interactive Maps**: Google Maps integration with real-time directions
- **Mobile Responsive**: Optimized for both desktop and mobile devices
- **Saved Addresses**: Store and manage frequently visited addresses
- **Real-time Updates**: Live route information including distance and duration

### User Interface
- **Sidebar Navigation**: Easy access to all features
- **Place Input**: Search and add destinations with autocomplete
- **Route Information**: Display total distance, duration, and optimized order
- **Mobile-First Design**: Seamless experience across all devices

## 🛠 Technology Stack

### Frontend
- **React 19.1.1** - Modern UI library
- **TypeScript 5.9.2** - Type-safe development
- **Redux Toolkit 2.8.2** - State management
- **Google Maps API** - Maps and routing services
- **Webpack 5** - Module bundling
- **Babel** - JavaScript compilation

### Backend
- **Python Flask** - REST API server
- **Flask-CORS** - Cross-origin resource sharing
- **Requests** - HTTP client for API integration

### Development Tools
- **Webpack Dev Server** - Development server with hot reload
- **TypeScript Compiler** - Type checking and compilation
- **CSS Loader** - Stylesheet processing

## 📋 Prerequisites

Before running this application, ensure you have:

1. **Node.js** (v16 or higher)
2. **Python** (v3.7 or higher)
3. **Google Maps API Key**
4. **Piramal Finance API Credentials**

## 🔧 Installation & Setup

### 1. Clone the Repository
```bash
git clone https://github.com/rbajaj047/Nirmaan-Hackathon-PRF.git
cd Nirmaan-Hackathon-PRF
```

### 2. Frontend Setup
```bash
# Navigate to the project directory
cd Nirmaan-Hackathon-PRF

# Install dependencies
npm install

# Create environment configuration
# Add your Google Maps API key to the appropriate configuration file
```

### 3. Backend Setup
```bash
# Navigate to server directory
cd server

# Install Python dependencies
pip install flask flask-cors requests

# Update API credentials in backend_api.py
# Replace API_KEY and AUTH_TOKEN with your actual credentials
```

### 4. Google Maps API Configuration
1. Get a Google Maps API key from [Google Cloud Console](https://console.cloud.google.com/)
2. Enable the following APIs:
   - Maps JavaScript API
   - Places API
   - Directions API
   - Geocoding API
3. Add your API key to the application configuration

### 5. Piramal Finance API Configuration
Update the following in `server/backend_api.py`:
```python
API_KEY = "your_piramal_api_key"
AUTH_TOKEN = "your_bearer_token"
```

## 🚀 Running the Application

### Start the Backend Server
```bash
cd server
python backend_api.py
```
The Flask server will start on `http://127.0.0.1:5000`

### Start the Frontend Development Server
```bash
# In the project root directory
npm start
```
The React application will start on `http://localhost:8080`

### Build for Production
```bash
npm run build
```

## 📁 Project Structure

```
Nirmaan-Hackathon-PRF/
├── public/
│   └── index.html              # HTML template
├── server/
│   └── backend_api.py          # Flask API server
├── src/
│   ├── components/             # React components
│   │   ├── Map.tsx            # Google Maps component
│   │   ├── Sidebar.tsx        # Main sidebar navigation
│   │   ├── PlaceInput.tsx     # Address input with autocomplete
│   │   ├── PlacesList.tsx     # List of selected places
│   │   ├── RouteInfo.tsx      # Route information display
│   │   ├── SavedAddresses.tsx # Saved addresses management
│   │   └── MessageArea.tsx    # Status messages
│   ├── hooks/
│   │   └── redux.ts           # Redux hooks
│   ├── services/
│   │   ├── addressService.ts  # Piramal API integration
│   │   └── googleMapsService.ts # Google Maps service
│   ├── store/
│   │   ├── index.ts           # Redux store configuration
│   │   └── routePlannerSlice.ts # Route planner state
│   ├── App.tsx                # Main application component
│   ├── App.css                # Application styles
│   ├── index.tsx              # Application entry point
│   ├── types.ts               # TypeScript type definitions
│   └── global.d.ts            # Global type declarations
├── .babelrc                   # Babel configuration
├── package.json               # Node.js dependencies
├── tsconfig.json              # TypeScript configuration
├── webpack.config.js          # Webpack configuration
└── README.md                  # Project documentation
```

## 🔌 API Endpoints

### Backend API
- `GET /get-addresses/{user_id}` - Fetch customer addresses for a user

### Piramal Finance Integration
- **Cases API**: Fetch all cases assigned to a user
- **Loan Summary API**: Get detailed loan information including addresses

## 📱 Usage Guide

### For Collection Agents

1. **Load Customer Addresses**
   - Enter your user ID to fetch assigned cases
   - Addresses are automatically loaded from Piramal Finance system

2. **Plan Your Route**
   - Add destinations using the search functionality
   - The system will optimize the route automatically
   - View total distance and estimated time

3. **Navigate**
   - Use the interactive map for turn-by-turn directions
   - Switch between desktop and mobile views
   - Save frequently visited addresses for quick access

### For Administrators

1. **User Management**
   - Monitor agent routes and efficiency
   - Access route optimization analytics
   - Manage saved addresses across teams

## 🔒 Security Considerations

- API keys and tokens should be stored securely
- Implement proper authentication for production use
- Use HTTPS in production environments
- Regularly rotate API tokens

## 🐛 Troubleshooting

### Common Issues

1. **Google Maps not loading**
   - Verify API key is correct and has proper permissions
   - Check browser console for errors
   - Ensure required APIs are enabled

2. **Backend connection failed**
   - Confirm Flask server is running on port 5000
   - Check CORS configuration
   - Verify API credentials

3. **Address fetching fails**
   - Validate Piramal Finance API credentials
   - Check network connectivity
   - Review server logs for detailed errors

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/new-feature`)
3. Commit your changes (`git commit -am 'Add new feature'`)
4. Push to the branch (`git push origin feature/new-feature`)
5. Create a Pull Request

## 📄 License

This project is licensed under the ISC License.

## 👥 Team

Developed for the Nirmaan Hackathon - Piramal Finance Route Optimization Challenge.

## 📞 Support

For technical support or questions:
- Create an issue in the GitHub repository
- Contact the development team

## 🔄 Version History

- **v1.0.0** - Initial release with core route planning functionality
- Integration with Piramal Finance APIs
- Google Maps integration
- Mobile-responsive design

---

**Note**: This application is designed specifically for Piramal Finance collection operations. Ensure you have proper authorization and API access before deployment.
