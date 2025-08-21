# Email Inbox Agent Chrome Extension

An intelligent Chrome extension that automatically classifies Gmail emails using smart, customizable rules - no API keys required! Everything works locally with pattern-based classification.

## 🎯 Features

- **Smart Email Classification**: Automatically categorize emails using intelligent rules
- **Domain-Based Classification**: Built-in patterns for popular Indian and international services
- **Keyword Matching**: Advanced keyword patterns for different email types
- **Custom Rules**: Create your own classification rules with flexible conditions
- **User Corrections**: Easily correct misclassifications to improve accuracy
- **Local Processing**: Everything works offline - no external APIs needed
- **Gmail Integration**: Seamless integration with Gmail interface

## 📋 Prerequisites

- Node.js & npm installed
- Google Chrome browser
- Gmail account

## ⚙️ Setup & Build

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd email-inbox-agent-1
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

## 🚀 Getting Started

1. **Add Categories**: Click the extension icon and add your email categories (e.g., Work, Personal, Shopping, Bills)
2. **Create Rules**: Set up classification rules or import default rules
3. **Activate Agent**: Click "Activate Agent" while on Gmail
4. **Watch it Work**: Your emails will be automatically tagged with categories

## 📊 Built-in Classifications

The extension comes with smart patterns for:

- **Shopping**: Amazon, Flipkart, Myntra, Nykaa, Zomato, Swiggy
- **Finance**: SBI, HDFC, ICICI, Paytm, PhonePe, Zerodha
- **Work**: TCS, Infosys, Wipro, HCL, corporate domains
- **Travel**: MakeMyTrip, IRCTC, Ola, Uber, hotel bookings
- **Bills**: Electricity, mobile, broadband, rent, maintenance
- **Government**: Income tax, GST, Aadhaar, passport services
- **Education**: BYJU'S, Unacademy, university emails
- **Healthcare**: Practo, Apollo, medicine orders

## 🔧 Rule Types

Create custom rules based on:
- **Sender**: Email address or name
- **Subject**: Email subject line
- **Domain**: Sender's domain (e.g., amazon.in)
- **Keywords**: Content-based classification

## 🎯 Rule Operations

- **Contains**: Text contains specific words
- **Equals**: Exact match
- **Starts with**: Text begins with specific words
- **Ends with**: Text ends with specific words
- **Case sensitive**: Optional case-sensitive matching

## 📁 Project Structure

```
email-inbox-agent-1/
├── content.ts              # Gmail integration & email processing
├── settings.ts             # Extension settings & UI logic
├── settings.html           # Settings interface
├── settings.css            # Styling
├── manifest.json           # Extension manifest
├── extension/              # Built extension files
│   ├── manifest.json
│   ├── settings.html
│   ├── settings.css
│   └── dist/
├── lib/
│   ├── classifier.ts       # Email classification logic
│   ├── domains.ts          # Domain-based classification
│   ├── keywords.ts         # Keyword-based classification
│   ├── rules.ts            # Rule management
│   └── db.ts              # Local database (IndexedDB)
└── package.json
```

## 🔄 How It Works

1. **Rule-Based Classification**: Emails are classified using user-defined rules
2. **Domain Matching**: Built-in domain patterns for common services
3. **Keyword Analysis**: Subject and content keyword matching
4. **User Learning**: Corrections improve future classifications
5. **Local Storage**: All data stays on your device

## 🛠️ Usage

1. **Setup Categories**: Add categories like "Work", "Personal", "Shopping"
2. **Create Rules**: Build custom rules or import defaults
3. **Activate**: Turn on the agent in Gmail
4. **Classify**: Watch emails get automatically tagged
5. **Correct**: Click the pencil icon to fix any misclassifications

## 🔒 Privacy & Security

- **100% Local**: No external API calls or data transmission
- **Offline Processing**: Works without internet for classification
- **Your Data**: All classifications stay on your device
- **No Tracking**: No usage analytics or data collection

## 🐛 Troubleshooting

- **Extension Not Working**: Reload the extension in Chrome extensions page
- **No Classifications**: Make sure you've added categories and activated the agent
- **Missing Tags**: Refresh Gmail page after activating the agent
- **Rules Not Working**: Check rule syntax and ensure categories exist

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 🙏 Acknowledgments

- Original creator: [Tom Shaw](https://github.com/IAmTomShaw)
- Built with TypeScript and modern web technologies
- Designed for Indian email patterns and services
- Inspired by the need for intelligent email management

---

**Note**: This extension works entirely locally and requires no API keys or external services. Your email data never leaves your device.