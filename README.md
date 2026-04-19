# Grafterr Landing Page

## 🚀 Overview

This project is a fully responsive landing page for Grafterr built using React.
It dynamically loads content from a local JSON file and simulates API behavior.

---

## 🛠 Tech Stack

* React (Functional Components + Hooks)
* JavaScript (ES6+)
* CSS (Custom styling, no frameworks)

---

## ✨ Features

* Dynamic content rendering from JSON
* Mock API with simulated delay (1000–1500ms)
* Custom hook for data fetching (`useContent`)
* Responsive carousel (1 / 2 / 3 items)
* Touch swipe support for mobile
* Skeleton loading states
* Error handling with retry functionality
* Clean and reusable component structure

---

## 📱 Responsive Design

* Mobile → 1 item
* Tablet → 2 items
* Desktop → 3 items

---

## ⚙️ Setup Instructions

```bash
npm install
npm start
```

---

## 🌐 Live Demo

👉 https://grafterr-landing-ten.vercel.app/

---

## 📂 Project Structure

```bash
src/
  components/
    ui/
  sections/
  hooks/
  services/
  data/
  styles/
```

---

## 🧠 Approach

Focused on:

* Building reusable components
* Using custom hooks for scalability
* Maintaining clean architecture
* Implementing responsive UI and smooth UX

---

## 📝 Notes

* Images are loaded from the `public/images` folder
* API is simulated using setTimeout
* No CSS frameworks used (as per requirement)
