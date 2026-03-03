const apiKeyEl = document.getElementById('apiKey');
const modelEl = document.getElementById('model');
const promptEl = document.getElementById('prompt');
const outputEl = document.getElementById('output');
const statusEl = document.getElementById('status');
const generateBtn = document.getElementById('generateBtn');
const copyBtn = document.getElementById('copyBtn');
const clearBtn = document.getElementById('clearBtn');

function setStatus(message, isError = false) {
  statusEl.textContent = message;
  statusEl.style.color = isError ? '#ff9f9f' : '#94e2a7';
}

function getResponseText(data) {
  if (typeof data.output_text === 'string' && data.output_text.trim()) {
    return data.output_text;
  }

  if (Array.isArray(data.output)) {
    const chunks = [];
    for (const item of data.output) {
      if (!item || !Array.isArray(item.content)) continue;
      for (const content of item.content) {
        if (content.type === 'output_text' && content.text) {
          chunks.push(content.text);
        }
      }
    }
    return chunks.join('\n').trim();
  }

  return '';
}

async function generateText() {
  const apiKey = apiKeyEl.value.trim();
  const model = modelEl.value.trim();
  const prompt = promptEl.value.trim();

  if (!apiKey) {
    setStatus('Please add your OpenAI API key.', true);
    return;
  }
  if (!prompt) {
    setStatus('Please enter one command.', true);
    return;
  }

  generateBtn.disabled = true;
  setStatus('Generating...');

  try {
    const response = await fetch('https://api.openai.com/v1/responses', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: model || 'gpt-4.1-mini',
        input: [
          {
            role: 'system',
            content:
              'You are a writing keyboard assistant. Expand the user command into a long, clear, polished response.',
          },
          {
            role: 'user',
            content: prompt,
          },
        ],
      }),
    });

    if (!response.ok) {
      const details = await response.text();
      throw new Error(`OpenAI error ${response.status}: ${details}`);
    }

    const data = await response.json();
    const text = getResponseText(data);

    if (!text) {
      throw new Error('The model returned an empty response.');
    }

    outputEl.value = text;
    setStatus('Done!');
  } catch (error) {
    setStatus(error.message || 'Failed to generate text.', true);
  } finally {
    generateBtn.disabled = false;
  }
}

async function copyOutput() {
  if (!outputEl.value.trim()) {
    setStatus('Nothing to copy yet.', true);
    return;
  }

  try {
    await navigator.clipboard.writeText(outputEl.value);
    setStatus('Copied to clipboard.');
  } catch {
    setStatus('Copy failed. Select and copy manually.', true);
  }
}

function clearAll() {
  promptEl.value = '';
  outputEl.value = '';
  setStatus('Cleared.');
}

generateBtn.addEventListener('click', generateText);
copyBtn.addEventListener('click', copyOutput);
clearBtn.addEventListener('click', clearAll);
