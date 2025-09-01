# Email Agent Chrome Extension

An AI-powered Chrome extension for generating, analyzing, and improving email content using OpenAI. All processing is done locally, and your API key is never stored outside your machine.

## 🎯 Use Cases

- **Generate and improve emails** with AI assistance
- **Summarize or analyze email content** before sending
- **Draft responses** using OpenAI

Perfect for:
- Professionals seeking quick, high-quality email drafts
- Anyone wanting to leverage AI for better communication

## 🚀 Features

- **Chrome Extension**: Seamless integration with Gmail and other webmail clients
- **OpenAI Integration**: Uses your own API key for secure, private requests
- **Local Storage Only**: API key is stored only on your device
- **Token Limit**: Each agent request is limited to 1000 tokens per email (ample for most emails)

## 📋 Prerequisites

- Node.js & npm installed
- Google Chrome browser
- OpenAI API key ([Get yours here](https://platform.openai.com/api-keys))

## ⚙️ Setup & Build

1. **Clone the repository:**
	```bash
	git clone https://github.com/IAmTomShaw/email-inbox-agent.git
	cd email-agent
	```

2. **Install dependencies:**
	```bash
	npm install
	```

3. **Build the extension:**
	```bash
	npm run build
	```

## 🧩 Install in Google Chrome

1. Open Chrome and go to `chrome://extensions`
2. Enable **Developer mode** (top right)
3. Click **Load unpacked**
4. Select the `extension/` folder inside this project
5. The Email Agent icon should appear in your browser

## 🔑 Setting Your OpenAI API Key

1. Get your API key from [OpenAI](https://platform.openai.com/api-keys)
2. Click the Email Agent icon in Chrome
3. Enter your API key in the settings page
4. Your key is stored **only on your device** (local storage)

## 🎬 Usage

1. Highlight or compose an email in your browser
2. Click the Email Agent icon
3. **Before running the agent, make sure to add your own Categories in the settings section.** This helps the agent organize and process your emails according to your workflow. Without these categories, the agent will not run.
4. Choose an action (generate, improve, summarize, etc.)
5. The agent will process your email (max 1000 tokens per request)

## 🛡️ Token Limits & Liability

- **Token Limit:** Each request is capped at 1000 tokens per email. This is more than enough for typical emails.
- **Liability:** The author takes **no responsibility** for excessive token usage or associated costs. Please monitor your OpenAI usage.

## 🔒 Privacy & Security

- Your OpenAI API key is stored **only on your machine** (local storage)
- The extension does **not transmit or store** your key externally
- All email processing is done locally via the extension and via the OpenAI API
- No data is sent to external servers other than the OpenAI API

## 🗂️ Project Structure

```
email-agent/
├── content.ts           # Main extension logic
├── manifest.json        # Chrome extension manifest
├── package.json         # Project metadata & scripts
├── settings.html        # Extension settings UI
├── settings.ts          # Settings logic
├── settings.css         # Settings styles
├── extension/           # Chrome extension build output
│   ├── manifest.json
│   ├── settings.html
│   ├── settings.css
├── lib/
│   ├── db.ts            # Local storage/database helpers
│   ├── local-storage.ts # Local storage utilities
│   ├── openai.ts        # OpenAI API integration
└── tsconfig.json        # TypeScript config
```

## 🐛 Troubleshooting

- **API Errors:** Check your OpenAI key and ensure it's valid
- **Extension Not Working:** Rebuild and reload the extension in Chrome
- **Token Limit Issues:** Requests over 1000 tokens will be truncated

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 👨‍💻 Credits

Created by **Tom Shaw** - [https://github.com/IAmTomShaw](https://github.com/IAmTomShaw)

---
**Disclaimer:** This extension is provided as-is. Use at your own risk. Monitor your OpenAI usage and costs.
