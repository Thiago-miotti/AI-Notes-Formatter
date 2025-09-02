# 📚 AI Notes Formatter

An intelligent note formatter for students that transforms basic notes into organized and structured summaries using artificial intelligence.

## ✨ Features

- **🎯 Intelligent Formatting**: Transforms disorganized notes into clear and structured summaries
- **📝 Markdown Support**: Formatted output in Markdown with emojis and organized sections
- **⚡ Modern Interface**: Responsive and intuitive UI with dark mode design
- **📋 Copy to Clipboard**: Functionality to copy formatted text
- **🔧 Input Validation**: Form validation and character limits
- **🚀 Optimized Performance**: Fast response with visual feedback

## 🎬 Demo

Watch the AI Notes Formatter in action:

<video width="100%" controls>
  <source src="packages/client/public/NotesFormatterDemonstration.mov" type="video/quicktime">
  Your browser does not support the video tag.
</video>

_See how raw notes are transformed into organized, structured summaries with just one click!_

## 🏗️ Architecture

The project uses a **monorepo** architecture with clear separation between client and server:

```
NotesFormatter/
├── packages/
│   ├── client/          # Frontend React + TypeScript
│   │   ├── src/
│   │   │   ├── components/
│   │   │   │   ├── noteFormatter/  # Main component
│   │   │   │   └── ui/             # Reusable UI components
│   │   │   └── App.tsx
│   │   └── package.json
│   └── server/          # Backend Node.js + Express
│       ├── controllers/  # API controllers
│       ├── services/     # Business logic
│       ├── llm/         # AI integration
│       └── package.json
└── README.md
```

## 🛠️ Technologies Used

### Frontend

- **React 19** - Main framework
- **TypeScript** - Static typing
- **TailwindCSS** - Styling
- **React Hook Form** - Form management
- **React Markdown** - Markdown rendering
- **Axios** - HTTP client
- **Radix UI** - Accessible components
- **Sonner** - Toast notifications

### Backend

- **Node.js** - JavaScript runtime
- **Express** - Web framework
- **TypeScript** - Static typing
- **Zod** - Schema validation
- **OpenAI API** - GPT-4o-mini integration
- **Bun** - Runtime and package manager

## 🚀 How to Use

### Prerequisites

- Node.js 18+ or Bun
- OpenAI API key

### Installation

1. **Clone the repository**

```bash
git clone <repository-url>
cd NotesFormatter
```

2. **Install client dependencies**

```bash
cd packages/client
npm install
```

3. **Install server dependencies**

```bash
cd ../server
npm install
```

4. **Set up environment variables**

```bash
# In the packages/server directory
cp .env.example .env
# Add your OpenAI API key
OPENAI_API_KEY=your_api_key_here
```

### Running the Project

1. **Start the server**

```bash
cd packages/server
npm run dev
```

2. **Start the client**

```bash
cd ../client
npm run dev
```

3. **Access the application**

```
http://localhost:5173
```

## 📖 How It Works

### 1. User Interface

- **Input Area**: Paste your raw notes in the text field
- **Format Button**: Click to process the notes
- **Output Area**: View the formatted result in Markdown

### 2. Processing

- **Validation**: The system validates the input (minimum 1 character, maximum 10,000)
- **AI Processing**: Notes are sent to GPT-4o-mini
- **Formatting**: AI reorganizes content following specific instructions

### 3. AI Formatting

The AI follows specific instructions to format notes:

- **📌 Class Title**: Extracted and formatted as H1
- **📅 Date and 👨‍🏫 Professor**: Included when available
- **📖 Content**: Organized in numbered sections with emojis
- **📝 Final Summary**: Paragraph summarizing the main points

## 🎨 Usage Example

### Input (Raw Notes)

```
math class today with prof silva
quadratic function f(x) = ax² + bx + c
vertex of parabola
discriminant delta = b² - 4ac
roots of equation
```

### Output (Formatted)

```markdown
# 📚 Quadratic Function

**📅 Date**: Today  
**👨‍🏫 Professor**: Silva

## 📖 Class Content

1. **🔹 Definition of Quadratic Function**
   - General form: f(x) = ax² + bx + c

2. **🔹 Parabola Characteristics**
   - 📋 Vertex of parabola
   - 🔑 Discriminant: Δ = b² - 4ac

3. **🔹 Equation Solving**
   - 📂 Calculation of equation roots

## 📝 Final Summary

The class covered the fundamentals of quadratic functions, including their general form, parabola characteristics through vertex and discriminant, as well as methods to find equation roots.
```

## 🔧 Advanced Configuration

### Customizing AI Instructions

Edit the file `packages/server/llm/prompts/formatterInstructions.txt` to modify how the AI formats notes.

### Adjusting AI Parameters

In the file `packages/server/services/formatter.service.ts`, you can adjust:

- **Model**: Change `gpt-4o-mini` to other models
- **Temperature**: Control creativity (0.2 = more conservative)
- **Max Tokens**: Limit response size

## 🤝 Contributing

1. Fork the project
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request
