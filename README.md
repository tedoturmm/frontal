# Frontal - PC Management Desktop Application

A powerful desktop application for managing and monitoring your PC with real-time system information, fan control, and game promotions.

## Features

- 🖥️ **System Monitoring**: Real-time CPU, GPU, RAM, and storage monitoring
- 🌀 **Fan Control**: Manual and automatic fan speed control for CPU and GPU
- 🎮 **Game Promotions**: Claim exclusive game promotions and deals
- 🌓 **Dark Mode**: Beautiful dark and light themes
- 🔄 **Auto-Updates**: Automatic application updates
- 🔐 **User Authentication**: Secure login and registration system

## Tech Stack

- **Frontend**: React 18 + Vite
- **Styling**: TailwindCSS
- **Desktop**: Electron
- **Backend**: Node.js + Express
- **Database**: MongoDB
- **System Info**: systeminformation library
- **Updates**: electron-updater

## Installation

1. Clone the repository
2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file based on `.env.example`:
```bash
cp .env.example .env
```

4. Make sure MongoDB is running locally or update the connection string in `.env`

5. Start the development server:
```bash
npm run dev
```

## Building

To build the application for production:

```bash
npm run build
```

For Windows:
```bash
npm run build:win
```

## Configuration

### MongoDB Setup
Make sure MongoDB is installed and running:
- Default connection: `mongodb://localhost:27017/frontal`
- Update `MONGODB_URI` in `.env` if using a different connection

### Auto-Updates
To enable auto-updates, configure the `publish` section in `package.json` with your GitHub repository details.

## Important Notes

- **DevTools**: DevTools are disabled in production builds for security
- **Fan Control**: Requires administrator privileges and compatible hardware drivers
- **System Info**: Automatically synced on user registration

## Security

- Passwords are hashed using bcrypt
- JWT tokens for authentication
- Environment variables for sensitive data
- DevTools disabled in production

## License

MIT
