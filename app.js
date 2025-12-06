// Notebook App - Main JavaScript

class NotebookApp {
    constructor() {
        this.notes = [];
        this.recognition = null;
        this.isRecording = false;
        this.currentTranscription = '';

        this.init();
    }

    init() {
        this.loadNotes();
        this.setupEventListeners();
        this.renderNotes();
        this.initializeSpeechRecognition();
    }

    // Initialize Web Speech API
    initializeSpeechRecognition() {
        if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
            const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
            this.recognition = new SpeechRecognition();
            this.recognition.continuous = true;
            this.recognition.interimResults = true;
            this.recognition.lang = 'en-US';

            this.recognition.onresult = (event) => {
                let interimTranscript = '';
                let finalTranscript = '';

                for (let i = event.resultIndex; i < event.results.length; i++) {
                    const transcript = event.results[i][0].transcript;
                    if (event.results[i].isFinal) {
                        finalTranscript += transcript + ' ';
                    } else {
                        interimTranscript += transcript;
                    }
                }

                this.currentTranscription = (finalTranscript || interimTranscript).trim();
                this.updateTranscriptionDisplay();
            };

            this.recognition.onerror = (event) => {
                console.error('Speech recognition error:', event.error);
                this.stopRecording();
                alert('Speech recognition error: ' + event.error);
            };

            this.recognition.onend = () => {
                if (this.isRecording) {
                    this.stopRecording();
                }
            };
        } else {
            console.warn('Speech recognition not supported in this browser');
        }
    }

    setupEventListeners() {
        // New text note
        document.getElementById('newNoteBtn').addEventListener('click', () => {
            this.showNoteEditor();
        });

        // Voice note
        document.getElementById('voiceNoteBtn').addEventListener('click', () => {
            if (!this.recognition) {
                alert('Speech recognition is not supported in your browser. Please use Chrome, Edge, or Safari.');
                return;
            }
            this.showVoiceRecorder();
        });

        // Save note
        document.getElementById('saveNoteBtn').addEventListener('click', () => {
            this.saveNote();
        });

        // Cancel note
        document.getElementById('cancelNoteBtn').addEventListener('click', () => {
            this.hideNoteEditor();
        });

        // Voice recording controls
        document.getElementById('startRecordingBtn').addEventListener('click', () => {
            this.startRecording();
        });

        document.getElementById('stopRecordingBtn').addEventListener('click', () => {
            this.stopRecording();
        });

        document.getElementById('cancelRecordingBtn').addEventListener('click', () => {
            this.stopRecording();
            this.hideVoiceRecorder();
        });

        // Save transcription
        document.getElementById('saveTranscriptionBtn').addEventListener('click', () => {
            this.saveTranscriptionAsNote();
        });
    }

    showNoteEditor() {
        document.getElementById('noteEditor').classList.remove('hidden');
        document.getElementById('voiceRecorder').classList.add('hidden');
        document.getElementById('noteTitle').value = '';
        document.getElementById('noteContent').value = '';
        document.getElementById('noteTitle').focus();
    }

    hideNoteEditor() {
        document.getElementById('noteEditor').classList.add('hidden');
    }

    showVoiceRecorder() {
        document.getElementById('voiceRecorder').classList.remove('hidden');
        document.getElementById('noteEditor').classList.add('hidden');
        document.getElementById('transcriptionResult').classList.add('hidden');
        this.currentTranscription = '';
    }

    hideVoiceRecorder() {
        document.getElementById('voiceRecorder').classList.add('hidden');
        document.getElementById('transcriptionResult').classList.add('hidden');
        this.currentTranscription = '';
    }

    startRecording() {
        if (!this.recognition) {
            alert('Speech recognition is not supported in your browser.');
            return;
        }

        this.isRecording = true;
        this.currentTranscription = '';

        try {
            this.recognition.start();

            document.getElementById('startRecordingBtn').classList.add('hidden');
            document.getElementById('stopRecordingBtn').classList.remove('hidden');
            document.getElementById('recordingIndicator').classList.add('active');
            document.getElementById('recordingText').textContent = 'Recording... Speak now!';
            document.getElementById('transcriptionResult').classList.remove('hidden');
            document.getElementById('transcriptionText').textContent = '';
        } catch (error) {
            console.error('Error starting recording:', error);
            this.isRecording = false;
        }
    }

    stopRecording() {
        if (this.recognition && this.isRecording) {
            this.isRecording = false;
            this.recognition.stop();

            document.getElementById('startRecordingBtn').classList.remove('hidden');
            document.getElementById('stopRecordingBtn').classList.add('hidden');
            document.getElementById('recordingIndicator').classList.remove('active');
            document.getElementById('recordingText').textContent = 'Recording stopped';
        }
    }

    updateTranscriptionDisplay() {
        document.getElementById('transcriptionText').textContent = this.currentTranscription || 'Listening...';
    }

    saveTranscriptionAsNote() {
        if (!this.currentTranscription) {
            alert('No transcription to save');
            return;
        }

        const note = {
            id: Date.now(),
            title: 'Voice Note - ' + new Date().toLocaleString(),
            content: this.currentTranscription,
            type: 'voice',
            date: new Date().toISOString()
        };

        this.notes.unshift(note);
        this.saveNotes();
        this.renderNotes();
        this.hideVoiceRecorder();

        alert('Voice note saved successfully!');
    }

    saveNote() {
        const title = document.getElementById('noteTitle').value.trim();
        const content = document.getElementById('noteContent').value.trim();

        if (!content) {
            alert('Please enter some content for your note');
            return;
        }

        const note = {
            id: Date.now(),
            title: title || 'Untitled Note',
            content: content,
            type: 'text',
            date: new Date().toISOString()
        };

        this.notes.unshift(note);
        this.saveNotes();
        this.renderNotes();
        this.hideNoteEditor();
    }

    deleteNote(id) {
        if (confirm('Are you sure you want to delete this note?')) {
            this.notes = this.notes.filter(note => note.id !== id);
            this.saveNotes();
            this.renderNotes();
        }
    }

    renderNotes() {
        const notesList = document.getElementById('notesList');
        const emptyState = document.getElementById('emptyState');

        if (this.notes.length === 0) {
            notesList.innerHTML = '';
            emptyState.classList.remove('hidden');
            return;
        }

        emptyState.classList.add('hidden');

        notesList.innerHTML = this.notes.map(note => `
            <div class="note-item">
                <h3>${this.escapeHtml(note.title)}</h3>
                <p>${this.escapeHtml(note.content)}</p>
                <div class="note-meta">
                    <div>
                        <span class="note-type ${note.type}">${note.type === 'voice' ? '🎤 Voice' : '📝 Text'}</span>
                    </div>
                    <div class="note-date">${new Date(note.date).toLocaleString()}</div>
                </div>
                <div class="note-actions">
                    <button class="btn btn-small btn-delete" onclick="app.deleteNote(${note.id})">Delete</button>
                </div>
            </div>
        `).join('');
    }

    saveNotes() {
        try {
            localStorage.setItem('notebookNotes', JSON.stringify(this.notes));
        } catch (error) {
            console.error('Error saving notes:', error);
            alert('Error saving notes to storage');
        }
    }

    loadNotes() {
        try {
            const stored = localStorage.getItem('notebookNotes');
            this.notes = stored ? JSON.parse(stored) : [];
        } catch (error) {
            console.error('Error loading notes:', error);
            this.notes = [];
        }
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
}

// Initialize app when DOM is ready
let app;
document.addEventListener('DOMContentLoaded', () => {
    app = new NotebookApp();
});
