# ReliefGrid | AI Disaster Response Platform

ReliefGrid is a modern Next.js application designed for intelligent disaster response coordination, powered by Firebase and Google's Gemini AI via Genkit.

## Core Features

- **AI-Powered Triage**: Automatically assesses and prioritizes emergency requests based on severity and demographics.
- **Logistics Optimization**: Generates AI recommendations for resource allocation (food, water, medical supplies).
- **Volunteer Matching**: Connects skilled volunteers to critical incidents based on proximity and expertise.
- **Admin Command Center**: Real-time dashboard with AI-generated situation summaries for decision-makers.

## Local Development

If you have downloaded this project, follow these steps to get it running on your local machine:

### 1. Install Dependencies
Run the following command in your terminal:
```bash
npm install
```

### 2. Environment Configuration
Create a `.env.local` file in the root directory and provide your API keys:
```env
GOOGLE_GENAI_API_KEY=your_api_key_here
# Add your Firebase configuration if connecting to your own Firebase project
```

### 3. Launch the Application
Start the Next.js development server:
```bash
npm run dev
```
The application will be accessible at [http://localhost:9002](http://localhost:9002).

### 4. Explore AI Flows
To test and debug the AI logic using the Genkit Developer UI:
```bash
npm run genkit:dev
```

## Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/) (App Router)
- **Database/Auth**: [Firebase](https://firebase.google.com/)
- **AI Orchestration**: [Genkit](https://js.genkit.dev/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) & [Shadcn UI](https://ui.shadcn.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
