#!/bin/bash
# Quick Setup Script for Route Optimizer Website

echo "╔════════════════════════════════════════════════════════════╗"
echo "║     Route Optimizer Website - Setup & Installation         ║"
echo "╚════════════════════════════════════════════════════════════╝"
echo ""

# Check Node.js installation
if ! command -v node &> /dev/null
then
    echo "❌ Node.js is not installed. Please install Node.js v14 or higher."
    echo "   Download from: https://nodejs.org/"
    exit 1
fi

echo "✓ Node.js found: $(node --version)"
echo "✓ npm found: $(npm --version)"
echo ""

# Install dependencies
echo "─────────────────────────────────────────────────────────────"
echo "Installing dependencies..."
echo "─────────────────────────────────────────────────────────────"
npm install

if [ $? -ne 0 ]; then
    echo "❌ Failed to install dependencies"
    exit 1
fi

echo ""
echo "✓ Dependencies installed successfully!"
echo ""

# Built information
echo "═════════════════════════════════════════════════════════════"
echo "✓ Setup Complete!"
echo "═════════════════════════════════════════════════════════════"
echo ""
echo "Available commands:"
echo ""
echo "  npm run dev     - Start development server (http://localhost:3000)"
echo "  npm run build   - Create production build"
echo "  npm run preview - Preview production build"
echo ""
echo "Start development:"
echo "  npm run dev"
echo ""
