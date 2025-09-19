# User Profiles React App

A simple single-page React application that fetches user data from a public API and displays it as a series of profile cards. The app also generates unique avatars for each user and shows a loading indicator while the data is being fetched.

## Features

- Fetches user data from the [JSONPlaceholder API](https://jsonplaceholder.typicode.com/users).
- Dynamically generates avatars using the [DiceBear Avatars API](https://avatars.dicebear.com).
- Displays a loading spinner while fetching data.
- Responsive design using Bootstrap for styling.

## Technologies Used

- **ReactJS**: JavaScript library for building user interfaces.
- **Bootstrap**: Front-end framework for responsive, mobile-first design.
- **DiceBear Avatars API**: Generates unique avatars based on the user's username.
- **JSONPlaceholder API**: Fake online REST API for testing and prototyping.

## Prerequisites

- Node.js and npm installed.
- Basic knowledge of ReactJS, HTML, and CSS.

## Setup

### 1. Clone the repository
git clone https://github.com/yourusername/user-profiles-react-app.git
cd user-profiles-react-app

**2. Install dependencies**
npm install

**2. Install dependencies**
npm install

**3. Start the development server**
npm start
This will launch the app in your browser at http://localhost:3000.

**How It Works**

**Fetching User Data:** The app fetches user data from https://jsonplaceholder.typicode.com/users using React's useEffect hook and stores it in the state using useState.

**Displaying Avatars:** For each user, the app generates a unique avatar based on the user's username using the DiceBear Avatars API.

**Loading State:** While data is being fetched, a loading spinner is displayed to improve the user experience.

**Responsive Design:** The app is styled using Bootstrap to ensure it's mobile-responsive.

**Contributing**
Feel free to fork this project and submit pull requests for improvements. Please follow the existing code style and write tests for any new features.
