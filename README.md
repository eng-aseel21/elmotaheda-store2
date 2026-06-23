# Elmotaheda Store - AI-Powered E-Commerce Platform

A modern, responsive, and interactive e-commerce landing page designed for an electronics trading company ("Elmotaheda for Import & Export"). This project integrates vanilla web technologies with Tailwind CSS and connects seamlessly to Google's Gemini API to provide an AI sales assistant.

## ✨ Features
* **AI Shopping Assistant:** Integrated with the **Gemini 2.5 Flash** model to provide smart, real-time product recommendations based on budget and user needs.
* **Resilience:** Implemented an **Exponential Backoff** retry algorithm to guarantee stable API requests under high load.
* **Dynamic Cart & Wishlist System:** Fully interactive frontend state management for adding/removing items, adjusting quantities, and live badge counter updates.
* **Responsive UI:** Tailored with a modern design fluidly adapted to all screen sizes (Mobile, Tablet, Desktop) using Tailwind CSS.
* **RTL Architecture:** Native Arabic interface design using optimized layout systems and professional typography (Cairo Font).

## 🚀 Technologies Used
* **Frontend Core:** HTML5, Vanilla JavaScript (ES6+)
* **Styling Framework:** Tailwind CSS (via CDN)
* **AI Engine:** Google Gemini API (`gemini-2.5-flash-preview-09-2025`)
* **Icons & Fonts:** Font Awesome Icons, Google Fonts (Cairo)

## 📂 Project Structure
```text
├── index.html          # Main HTML structure and layout
├── css/
│   └── style.css       # Custom styles, animations, and shapes
└── js/
    └── app.js          # Cart logic, UI interactions, and Gemini API integration 