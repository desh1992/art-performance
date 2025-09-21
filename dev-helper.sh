#!/bin/bash

# Development Helper Script for Kaiulani Performance Coaching

echo "🚀 Kaiulani Performance Coaching - Development Helper"
echo "=================================================="

# Function to clean and restart dev server
clean_dev() {
    echo "🧹 Cleaning build cache and restarting dev server..."
    rm -rf .next
    rm -rf node_modules/.cache
    npm run dev
}

# Function to check if dev server is running
check_dev() {
    if lsof -Pi :3000 -sTCP:LISTEN -t >/dev/null ; then
        echo "✅ Dev server is running on port 3000"
        echo "🌐 Open: http://localhost:3000"
    elif lsof -Pi :3001 -sTCP:LISTEN -t >/dev/null ; then
        echo "✅ Dev server is running on port 3001"
        echo "🌐 Open: http://localhost:3001"
    else
        echo "❌ Dev server is not running"
        echo "💡 Run: npm run dev"
    fi
}

# Function to show available commands
show_help() {
    echo "Available commands:"
    echo "  clean    - Clean cache and restart dev server"
    echo "  check    - Check if dev server is running"
    echo "  help     - Show this help message"
    echo ""
    echo "Quick commands:"
    echo "  npm run dev:clean  - Clean and start dev server"
    echo "  npm run dev:port   - Start dev server on port 3000"
    echo "  npm run build      - Build for production"
}

# Main script logic
case "$1" in
    "clean")
        clean_dev
        ;;
    "check")
        check_dev
        ;;
    "help"|"")
        show_help
        ;;
    *)
        echo "❌ Unknown command: $1"
        show_help
        ;;
esac
