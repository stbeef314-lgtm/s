# **App Name**: SoraX AI Builder

## Core Features:

- PayPal Checkout Integration (ZAR): Integrate PayPal to support payments in ZAR for six different subscription plans, including automatic profit margin calculation and redirection to PayPal Checkout.
- Backend Webhook for Payment Verification: Create a secure POST endpoint (/api/paypal-webhook) to verify PayPal payments, extract relevant information (user ID, email, amount, plan), store the transaction in the database, and trigger the plan upgrade and Build Room creation.
- White-Labeled Plan Upgrade & Project Creation: Develop backend API endpoints to automatically upgrade user plans and create private Build Rooms, ensuring all processes are white-labeled with SoraX branding.
- Build Room Dashboard with Live Updates: Design an intuitive Build Room dashboard providing live build logs, real-time app preview, and side panel controls for page management, theme customization, authentication, and API/database connections. Use WebSockets for live updates.
- AI-Powered Section Regeneration: Use a generative AI tool to allow users to regenerate specific sections of their application, offering varied design and functional options based on their project needs.
- Publish & Export Functionality: Implement 'Publish' and 'Export' buttons to deploy the app live to SoraX hosting or download the code as a ZIP file via white-labeled API endpoints.
- User Authentication with Enhanced Security: Integrate email/password and Google login options using Firebase Auth or JWT sessions. Securely store user data (ID, plan, project, history, payment) and ensure only authenticated users can access their Build Rooms.

## Style Guidelines:

- Primary color: A vivid purple (#A06AB7), creating a futuristic and technological feel. 
- Background color: Dark navy (#1A1B26), complementing the purple primary and aligning with a dark theme aesthetic.
- Accent color: Electric blue (#63C5DA), used for highlights and interactive elements, adding contrast and neon accents.
- Headline font: 'Space Grotesk' (sans-serif), lends a techy and futuristic touch to headlines. Body font: 'Inter' (sans-serif) provides clear, readable text throughout the app. 
- Use a set of minimalist, line-based icons with neon color accents to represent various functions and features, complementing the dark theme.
- Design a responsive, grid-based layout that adapts seamlessly to different screen sizes, featuring a sleek and intuitive user interface.
- Incorporate subtle animations and transitions, such as fade-ins and smooth scrolling, to enhance user experience without being distracting.