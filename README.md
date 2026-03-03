# Mobile AI Keyboard

A lightweight mobile-first keyboard page that connects to OpenAI and expands one command into longer writing.

## Features

- Enter a single command/prompt.
- Connect directly to OpenAI Responses API.
- Generate long text from one command.
- Copy generated output with one tap.

## Run locally

```bash
python3 -m http.server 8000
```

Then open: <http://localhost:8000>

## Usage

1. Paste your OpenAI API key (`sk-...`).
2. Optionally change the model.
3. Enter your one-line command.
4. Tap **Generate long sentence**.
5. Copy output.

> Note: This demo sends the API key from the browser directly to OpenAI. For production, use a backend proxy to keep API keys secret.
