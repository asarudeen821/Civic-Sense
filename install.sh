#!/bin/bash

echo "========================================"
echo "  CIVIC SENSE - Installation Script"
echo "========================================"
echo ""

echo "[1/4] Checking Node.js installation..."
if ! command -v node &> /dev/null; then
    echo "ERROR: Node.js is not installed!"
    echo "Please install Node.js from https://nodejs.org/"
    exit 1
fi
echo "✓ Node.js is installed"

echo ""
echo "[2/4] Installing Backend Dependencies..."
cd backend
npm install
if [ $? -ne 0 ]; then
    echo "ERROR: Backend installation failed!"
    exit 1
fi
echo "✓ Backend dependencies installed"

echo ""
echo "[3/4] Installing Frontend Dependencies..."
cd ../frontend
npm install
if [ $? -ne 0 ]; then
    echo "ERROR: Frontend installation failed!"
    exit 1
fi
echo "✓ Frontend dependencies installed"

echo ""
echo "[4/4] Setup Complete!"
echo ""
echo "========================================"
echo "  Installation Successful! ✓"
echo "========================================"
echo ""
echo "Next Steps:"
echo "1. Start MongoDB: mongod"
echo "2. Start Backend: cd backend && npm start"
echo "3. Start Frontend: cd frontend && npm start"
echo ""
echo "For detailed instructions, see QUICKSTART.md"
echo ""
