# കൃഷി സഹായി (Krishi Sahayi) - AI-Powered Agricultural Advisory System

An intelligent agricultural advisory system that provides farmers with expert advice in their native language, supporting Malayalam, Hindi, and English with comprehensive translation capabilities.

## Features

- 🌾 **Multilingual Support**: Available in Malayalam, Hindi, English, Tamil, Telugu, and Kannada
- 🎤 **Voice Interface**: Voice input and output for low-literacy farmers
- 🔍 **Category-based Advisory**: Specialized guidance for pests, weather, inputs, subsidies, and market prices
- 💬 **Interactive Chat**: Real-time AI-powered conversation with farming experts
- 🌙 **Dark/Light Mode**: Comfortable viewing in any lighting condition
- 📱 **Responsive Design**: Works seamlessly on mobile, tablet, and desktop

## Screenshots

### Dashboard
The main dashboard provides easy access to different farming categories with weather information and recent updates.

### Chat Interface
Interactive chat system with AI responses, voice input/output, and message actions.

## Technology Stack

- **Frontend**: React 18 + TypeScript
- **Styling**: Tailwind CSS v4
- **UI Components**: Radix UI primitives
- **Icons**: Lucide React
- **Build Tool**: Vite
- **Package Manager**: npm/yarn

## Prerequisites

Before running this project, make sure you have:

- Node.js (version 18 or higher)
- npm or yarn package manager

## Installation & Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd krishi-sahayi
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173` to see the application.

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Project Structure

```
krishi-sahayi/
├── components/
│   ├── ui/                      # Reusable UI components (shadcn/ui)
│   ├── figma/                   # Figma integration components
│   ├── Header.tsx               # App header with navigation
│   ├── ChatInterface.tsx        # AI chat functionality
│   ├── CategorySelector.tsx     # Farming category selection
│   ├── LanguageProvider.tsx     # Multi-language support
│   ├── TranslationService.tsx   # Translation between ML/HI/EN
│   ├── VoiceProvider.tsx        # Voice input/output
│   ├── Analytics.tsx            # Usage analytics
│   └── ServerStatus.tsx         # Backend connection status
├── supabase/functions/server/   # Supabase backend functions
├── styles/
│   └── globals.css              # Global styles and themes (Tailwind v4)
├── utils/supabase/              # Supabase utilities
├── App.tsx                      # Main app component
├── main.tsx                     # App entry point
└── index.html                   # HTML template
```

## Customization

### Adding New Languages

1. Edit `src/components/LanguageProvider.tsx`
2. Add language to the `languages` array
3. Add translations to the `translations` object

### Adding New Categories

1. Edit `src/components/Dashboard.tsx`
2. Add new category to the `categories` array
3. Update AI responses in `src/components/ChatInterface.tsx`

### Styling

- Modify CSS variables in `src/styles/globals.css` for theme customization
- Update Tailwind classes in components for layout changes

## Deployment

### Building for Production

```bash
npm run build
```

The built files will be in the `dist/` directory.

### Deploy to Vercel

1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`
3. Follow the prompts

### Deploy to Netlify

1. Build the project: `npm run build`
2. Drag and drop the `dist/` folder to Netlify

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit changes: `git commit -m 'Add feature'`
4. Push to branch: `git push origin feature-name`
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support and questions:
- Create an issue on GitHub
- Email: [your-email@domain.com]

## Future Enhancements

- Real-time weather API integration
- Voice recognition using Web Speech API
- User authentication and profile management
- Offline functionality with service workers
- Push notifications for important alerts
- Integration with government agricultural databases