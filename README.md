📌 Mounting (React Class Components Lifecycle Project)

This project demonstrates the Mounting phase of React class components, focusing on:

componentDidMount
setState
setInterval
Conditional rendering
Basic state management
🚀 Features
Class-based React component
Profile data stored in state (person object)
Toggle button to show/hide profile
Live timer showing time since component mounted
Uses React lifecycle method: componentDidMount
Proper cleanup using componentWillUnmount
🧠 What You Learn

This project helps you understand:

How React class components work
How state is managed in class components
How lifecycle methods control component behavior
How to run side effects (like timers)
How React updates UI when state changes
📂 Project Structure
Mounting/
│
├── src/
│   ├── App.jsx (or App.js)
│   └── main.jsx
│
├── public/
├── package.json
└── README.md
⚙️ How It Works
1. Component State

The state contains:

person → user profile data
shows → controls visibility of profile
time → tracks seconds since mount
2. Lifecycle Method
componentDidMount() {
  this.interval = setInterval(() => {
    this.setState((prevState) => ({
      time: prevState.time + 1,
    }));
  }, 1000);
}
Runs once when the component loads
Starts a timer
Updates time every 1 second
3. Cleanup
componentWillUnmount() {
  clearInterval(this.interval);
}
Stops the timer when component is removed
Prevents memory leaks
4. Toggle Profile

A button is used to show/hide the profile using:

this.setState(prevState => ({
  shows: !prevState.shows
}));
▶️ How to Run the Project
npm install
npm run dev   # (Vite)

or

npm start     # (CRA)
📸 Demo
Click the button to show/hide profile
Watch the timer increase every second
🛠 Tech Stack
React
JavaScript (ES6+)
Class Components
📚 Key Concept

This project focuses on the Mounting phase of React lifecycle:

Component loads → componentDidMount() runs → side effects start