#!/bin/bash

# Setup NVM
export NVM_DIR="$HOME/.nvm"
[ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh"
[ -s "$NVM_DIR/bash_completion" ] && \. "$NVM_DIR/bash_completion"

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "Installing Node.js..."
    nvm install node
    nvm use node
    nvm alias default node
fi

# Verify installation
echo "Node.js version: $(node --version)"
echo "npm version: $(npm --version)"
echo ""

# Navigate to project directory
cd /Users/kshitizagarwal/Desktop/reelestate

# Install dependencies
if [ ! -d "node_modules" ]; then
    echo "Installing dependencies..."
    npm install
    echo ""
fi

# Start the development server
echo "Starting development server..."
echo "Open http://localhost:3000 in your browser"
echo ""
npm run dev


