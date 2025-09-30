# Krishi Sahayi - Windows Setup Guide

## Prerequisites

1. **Node.js** (version 18 or higher)
   - Download from: https://nodejs.org/
   - Choose the LTS version
   - Make sure to check "Add to PATH" during installation

2. **VS Code**
   - Download from: https://code.visualstudio.com/
   - Install the following extensions:
     - ES7+ React/Redux/React-Native snippets
     - Tailwind CSS IntelliSense
     - Auto Rename Tag
     - Bracket Pair Colorizer
     - GitLens

3. **Git for Windows**
   - Download from: https://git-scm.com/download/win

## Installation Steps

1. **Clone or Download the Project**
   ```bash
   # If using Git
   git clone <repository-url>
   cd krishi-sahayi
   
   # Or download and extract the ZIP file
   ```

2. **Open in VS Code**
   ```bash
   code .
   ```
   
   Or open VS Code and use File > Open Folder to select the project directory.

3. **Install Dependencies**
   
   Open the integrated terminal in VS Code (Ctrl + ` or Terminal > New Terminal) and run:
   ```bash
   npm install
   ```

4. **Start Development Server**
   ```bash
   npm run dev
   ```

5. **Open in Browser**
   - The app will automatically open at http://localhost:5173
   - If it doesn't open automatically, manually navigate to http://localhost:5173

## Available Scripts

- `npm run dev` - Start development server (with hot reload)
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run linting

## Project Structure

```
krishi-sahayi/
├── components/          # React components
│   ├── ui/             # UI components (buttons, cards, etc.)
│   ├── Header.tsx      # App header
│   ├── ChatInterface.tsx  # AI chat system
│   └── ...             # Other components
├── styles/
│   └── globals.css     # Global CSS (Tailwind v4)
├── supabase/           # Backend functions
├── App.tsx             # Main app component
├── main.tsx            # Entry point
├── package.json        # Dependencies
└── README.md           # Documentation
```

## Troubleshooting

### Common Issues:

1. **Node version error**
   - Make sure you have Node.js 18 or higher
   - Check version: `node --version`

2. **Permission errors on Windows**
   - Run VS Code as Administrator if needed
   - Or use PowerShell as Administrator

3. **Port already in use**
   - Kill the process using port 5173
   - Or the dev server will automatically use a different port

4. **Dependencies not installing**
   - Delete `node_modules` folder and `package-lock.json`
   - Run `npm install` again

5. **TypeScript errors**
   - Make sure all dependencies are installed
   - Restart VS Code TypeScript service: Ctrl+Shift+P > "TypeScript: Restart TS Server"

## Features

- 🌾 Agricultural advisory system
- 🗣️ Malayalam, Hindi, English support
- 🎤 Voice input/output
- 💬 AI-powered chat
- 📱 Responsive design
- 🌙 Dark/Light mode

## Development Tips

1. **Hot Reload**: Changes are automatically reflected in the browser
2. **Console**: Use F12 to open browser developer tools for debugging
3. **VS Code Extensions**: Install recommended extensions for better development experience
4. **Tailwind Classes**: Use Tailwind IntelliSense extension for CSS class suggestions

## Support

For issues or questions:
- Check the console for error messages
- Refer to the README.md file
- Create an issue on the project repository