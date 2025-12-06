# Notebook App

A simple, modern notebook application that allows you to create text notes and transcribe voice recordings to text.

## Features

- **Text Notes**: Create and save text notes with titles
- **Voice Transcription**: Record voice messages and automatically transcribe them to text using Web Speech API
- **Persistent Storage**: All notes are automatically saved to browser localStorage
- **Beautiful UI**: Modern, responsive design with gradient backgrounds
- **Note Management**: View all your notes with timestamps and delete unwanted notes

## How to Use

1. **Open the app**: Simply open `index.html` in a web browser (Chrome, Edge, or Safari recommended for voice features)

2. **Create a Text Note**:
   - Click "New Text Note" button
   - Enter a title (optional)
   - Type your note content
   - Click "Save Note"

3. **Create a Voice Note**:
   - Click "Record Voice Note" button
   - Click "Start Recording"
   - Speak your message
   - Click "Stop Recording" when finished
   - Review the transcription
   - Click "Save as Note" to save it

4. **Manage Notes**:
   - All notes appear in the "Your Notes" section
   - Each note shows its type (Text or Voice), content, and timestamp
   - Click "Delete" to remove a note

## Browser Compatibility

- **Voice transcription** requires a modern browser with Web Speech API support:
  - Google Chrome (recommended)
  - Microsoft Edge
  - Safari
  - Note: Firefox has limited support

- **Text notes** work in all modern browsers

## Technical Stack

- Pure HTML, CSS, and JavaScript (no frameworks required)
- Web Speech API for voice recognition
- localStorage for data persistence

## Files

- `index.html` - Main application structure
- `styles.css` - Styling and layout
- `app.js` - Application logic and functionality
