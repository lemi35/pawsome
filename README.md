# Pet Food Tracker

A modern, responsive web application designed to help pet owners track their pet's nutrition and food expenses. This application allows users to log meals, monitor daily caloric intake against goals, and view consumption history, ensuring pets stay healthy and within budget.

## Project Overview

Pet Food Tracker was built to solve the problem of inconsistent pet feeding tracking. It provides a simple, intuitive interface for logging different types of food (dry kibble, wet food, treats) and visualizes the data to give owners immediate feedback on their pet's satiety and nutritional balance.

## Key Features

-   **Food Logging**: Quickly log meals with a "Quick Add" feature or select from a comprehensive list of food options.
-   **Custom Time Entry**: Log food for specific times and dates, not just "now". accurately reflecting meal times.
-   **Daily Stats & Analysis**:
    -   Real-time progress bar showing daily calorie consumption vs. goal.
    -   Visual "Satiety Level" indicator.
    -   Daily cost tracking.
-   **History Management**: View a detailed history of all logged items with the ability to delete entries.
-   **Data Persistence**: All data is securely stored in the cloud using Firebase Firestore, synced across devices.
-   **Responsive Design**: A mobile-first UI that looks great on phones, tablets, and desktops (using custom FantaCSS).

## Tech Stack

-   **Frontend**: React.js, Vite
-   **Backend / Database**: Firebase (Authentication & Firestore)
-   **Styling**: Custom CSS (FantaCSS architecture)
-   **State Management**: React Context API & Hooks

## Getting Started

Follow these instructions to get a copy of the project running on your local machine.

### Prerequisites

-   Node.js (v14 or higher)
-   npm (v6 or higher)

### Installation

1.  **Clone the repository**
    ```bash
    git clone https://github.com/yourusername/pet-food-tracker.git
    cd pet-food-tracker
    ```

2.  **Install dependencies**
    ```bash
    npm install
    ```

3.  **Configure Firebase**
    -   Create a project in the [Firebase Console](https://console.firebase.google.com/).
    -   Enable **Authentication** and **Firestore Database**.
    -   Create a file named `firebase.js` in `src/` (or check existing configuration) and add your Firebase config keys:
        ```javascript
        // src/firebase.js
        import { initializeApp } from "firebase/app";
        // ... other imports

        const firebaseConfig = {
          apiKey: "YOUR_API_KEY",
          authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
          projectId: "YOUR_PROJECT_ID",
          // ... other config vars
        };

        export const app = initializeApp(firebaseConfig);
        ```

4.  **Run the application**
    ```bash
    npm run dev
    ```
    Open [http://localhost:5173](http://localhost:5173) to view it in the browser.

## Deployment

This project is optimized for deployment on platforms like Netlify or Vercel.

### Deploying to Netlify
1.  Connect your GitHub repository to Netlify.
2.  Set the **Build Command** to `npm run build`.
3.  Set the **Publish Directory** to `dist`.
4.  Add your Firebase environment variables in the Netlify dashboard if you are using `.env` files (recommended for security).

### Deploying to Vercel
1.  Import your project from GitHub.
2.  Vercel automatically detects Vite settings.
3.  Deploy!

## Future Improvements

-   **Multiple Pet Support**: Profiles for tracking multiple pets separately.
-   **Visualization Charts**: Weekly/Monthly trends for calories and costs.
-   **Custom Food Database**: Allow users to add their own custom food items to the list.

## Author

**Elena Mitina**
-   [LinkedIn](https://linkedin.com/in/yourprofile)
-   [GitHub](https://github.com/yourusername)

---
*This project is part of my portfolio demonstrating full-stack development capabilities with React and Firebase.*
