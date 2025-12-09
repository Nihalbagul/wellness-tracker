# Wellness Tracker - React Native Expo App

A comprehensive health and wellness tracking mobile application built with React Native (Expo), TypeScript, Firebase, and OpenAI integration. This app demonstrates all the skills required for a Full Stack React Native Developer position.

## 🎯 Features

### Core Features
- ✅ **Onboarding Flow** - Multi-step user onboarding with profile setup
- ✅ **Daily Check-ins** - Track mood, energy levels, sleep, and notes
- ✅ **AI-Powered Food Logging** - Log meals with OpenAI nutritional analysis
- ✅ **Steps Tracking** - Real-time step counting using device sensors
- ✅ **Partner Sync** - Share wellness data with a partner (ready for implementation)
- ✅ **Firebase Backend** - Complete Firebase integration (Auth, Firestore, Cloud Functions ready)
- ✅ **Clean UI/UX** - Modern, beautiful interface with smooth animations

### Technical Highlights
- **Expo Router** - Navigation with React Navigation
- **TypeScript** - Full type safety throughout the app
- **Firebase** - Authentication, Firestore database, Cloud Functions ready
- **OpenAI API** - GPT-4 integration for food analysis
- **Device Sensors** - Pedometer integration for step tracking
- **EAS Build Ready** - Configured for Expo Application Services builds
- **Clean Architecture** - Well-organized code structure

## 📁 Project Structure

```
wellness-tracker/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   └── Input.tsx
│   ├── config/              # Configuration files
│   │   ├── firebase.ts      # Firebase setup
│   │   └── openai.ts        # OpenAI integration
│   ├── context/             # React Context providers
│   │   └── AuthContext.tsx
│   ├── navigation/          # Navigation setup
│   │   └── AppNavigator.tsx
│   ├── screens/             # App screens
│   │   ├── HomeScreen.tsx
│   │   ├── LoginScreen.tsx
│   │   ├── OnboardingScreen.tsx
│   │   ├── CheckInScreen.tsx
│   │   ├── FoodLogScreen.tsx
│   │   └── ProfileScreen.tsx
│   ├── services/            # Business logic & API calls
│   │   ├── authService.ts
│   │   ├── checkInService.ts
│   │   ├── foodLogService.ts
│   │   ├── stepsService.ts
│   │   └── partnerService.ts
│   ├── types/               # TypeScript type definitions
│   │   └── index.ts
│   └── utils/               # Utility functions
│       └── dateUtils.ts
├── assets/                  # Images and static assets
├── App.tsx                  # Main app entry point
├── app.json                 # Expo configuration
├── package.json             # Dependencies
└── tsconfig.json            # TypeScript configuration
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn
- Expo CLI (`npm install -g expo-cli`)
- Firebase project (for backend)
- OpenAI API key (for food analysis)
- iOS Simulator / Android Emulator or physical device with Expo Go

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd wellness-tracker
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` and add your:
   - Firebase configuration (from Firebase Console)
   - OpenAI API key

4. **Configure Firebase**
   - Create a Firebase project at [Firebase Console](https://console.firebase.google.com/)
   - Enable Authentication (Email/Password)
   - Create Firestore database
   - Copy your Firebase config to `.env`

5. **Run the app**
   ```bash
   npm start
   ```
   
   Then:
   - Press `i` for iOS simulator
   - Press `a` for Android emulator
   - Scan QR code with Expo Go app on your phone

## 📱 Building for Production

### EAS Build Setup

1. **Install EAS CLI**
   ```bash
   npm install -g eas-cli
   ```

2. **Login to Expo**
   ```bash
   eas login
   ```

3. **Configure EAS**
   ```bash
   eas build:configure
   ```

4. **Build for Android**
   ```bash
   eas build --platform android
   ```

5. **Build for iOS**
   ```bash
   eas build --platform ios
   ```

### Local Development Build

```bash
# Android
npx expo run:android

# iOS
npx expo run:ios
```

## 🛠️ Tech Stack

- **Framework**: React Native (Expo SDK 54)
- **Language**: TypeScript
- **Navigation**: React Navigation 6
- **Backend**: Firebase (Auth, Firestore)
- **AI Integration**: OpenAI GPT-4
- **State Management**: React Context API
- **UI Components**: Custom components + Expo Vector Icons
- **Build System**: EAS Build (Expo Application Services)

## 📋 Key Features Implementation

### 1. Onboarding Flow
- Multi-step wizard with profile setup
- Goal setting
- Account creation
- Firebase user creation

### 2. Daily Check-ins
- Mood tracking (5 options)
- Energy level slider (1-10)
- Sleep hours input
- Optional notes
- Firestore persistence

### 3. AI Food Logging
- Meal type selection (Breakfast, Lunch, Dinner, Snack)
- Natural language food description
- OpenAI GPT-4 analysis:
  - Calorie estimation
  - Macronutrient breakdown (Protein, Carbs, Fats)
  - Health suggestions
- Real-time analysis feedback

### 4. Steps Tracking
- Real-time pedometer integration
- Daily step goal (10,000 steps)
- Progress visualization
- Firebase sync
- Background updates

### 5. Partner Sync (Ready)
- Partner linking functionality
- Data sharing preferences
- Sync status tracking
- Ready for bidirectional sync implementation

## 🎨 UI/UX Features

- **Modern Design**: Clean, minimalist interface
- **Gradient Buttons**: Beautiful primary actions
- **Card-based Layout**: Organized information display
- **Smooth Animations**: Native feel
- **Responsive**: Works on all screen sizes
- **Dark Mode Ready**: Can be extended

## 🔐 Security

- Firebase Authentication with email/password
- Secure API key storage (environment variables)
- Firestore security rules ready (needs configuration)
- Input validation on all forms

## 📊 Data Models

### User
```typescript
{
  id: string;
  email: string;
  name: string;
  partnerId?: string;
  onboardingCompleted: boolean;
  createdAt: Date;
}
```

### Daily Check-in
```typescript
{
  id: string;
  userId: string;
  date: string;
  mood: 'great' | 'good' | 'okay' | 'tired' | 'stressed';
  energyLevel: number; // 1-10
  sleepHours: number;
  notes?: string;
  createdAt: Date;
}
```

### Food Log
```typescript
{
  id: string;
  userId: string;
  date: string;
  mealType: 'breakfast' | 'lunch' | 'dinner' | 'snack';
  description: string;
  aiAnalysis?: {
    calories?: number;
    nutrients?: { protein, carbs, fats };
    suggestions?: string;
  };
  createdAt: Date;
}
```

## 🧪 Testing

### Manual Testing Checklist
- [ ] User registration and login
- [ ] Onboarding flow completion
- [ ] Daily check-in creation and updates
- [ ] Food logging with AI analysis
- [ ] Steps tracking (requires physical device)
- [ ] Navigation between screens
- [ ] Profile and settings

### Testing on Physical Device
1. Install Expo Go app
2. Run `npm start`
3. Scan QR code
4. Test sensor features (steps) on real device

## 📝 Environment Variables

Create a `.env` file with:

```env
EXPO_PUBLIC_FIREBASE_API_KEY=your-key
EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=your-domain
EXPO_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET=your-bucket
EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your-sender-id
EXPO_PUBLIC_FIREBASE_APP_ID=your-app-id
EXPO_PUBLIC_OPENAI_API_KEY=your-openai-key
```

## 🚢 Deployment

### Expo Go (Development)
- Already works with `npm start`
- Share via Expo Go app

### Standalone Apps
- Use EAS Build for production builds
- Submit to App Store / Play Store
- Configure app.json for production

## 📚 Documentation

- [Expo Documentation](https://docs.expo.dev/)
- [React Navigation](https://reactnavigation.org/)
- [Firebase Docs](https://firebase.google.com/docs)
- [OpenAI API](https://platform.openai.com/docs)

## 🎯 Job Application Highlights

This project demonstrates:

✅ **Expo Experience**
- Routing with React Navigation
- EAS builds configuration
- Component architecture
- Sensor integration (Pedometer)
- API calls (Firebase, OpenAI)

✅ **TypeScript**
- Full type safety
- Interface definitions
- Type inference

✅ **Firebase**
- Authentication
- Firestore database
- Cloud Functions ready
- Real-time data sync

✅ **Clean Code**
- Organized structure
- Reusable components
- Service layer pattern
- Error handling

✅ **Modern UI**
- Beautiful design
- Smooth UX
- Responsive layout

✅ **AI Integration**
- OpenAI API usage
- Natural language processing
- Smart suggestions

## 🤝 Contributing

This is a portfolio project. Feel free to fork and enhance!

## 📄 License

MIT License - feel free to use this for your portfolio!

## 👨‍💻 Author

Built as a portfolio project demonstrating React Native, Expo, Firebase, and AI integration skills.

---

**Ready for Job Application!** 🚀

This app showcases all the skills mentioned in the job posting:
- React Native (Expo) ✅
- TypeScript ✅
- Firebase ✅
- OpenAI API ✅
- Clean UI/UX ✅
- Fast shipping ✅

