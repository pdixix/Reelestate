#!/bin/bash

cd /Users/kshitizagarwal/Desktop/reelestate

# Load NVM
export NVM_DIR="$HOME/.nvm"
[ -s "$NVM_DIR/nvm.sh" ] && source "$NVM_DIR/nvm.sh"

# Use Node.js
nvm use node

# Start the server
echo "🚀 Starting ReelEstate development server..."
echo "📱 The app will be available at http://localhost:3000"
echo ""
npm run dev


