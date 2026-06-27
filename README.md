# The Imperial Academy Website

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

A premium, luxury static website for an elite international school named "The Imperial Academy". Designed with cinematic visuals, smooth scroll animations, glassmorphism, and a modern aesthetic.

## Features

- **Cinematic Hero Video**: An immersive video background greeting users on the homepage.
- **Floating Navigation**: A transparent navigation bar that seamlessly transitions to solid on scroll.
- **Scroll Animations**: Elements fade, slide, and zoom into view elegantly using the Intersection Observer API.
- **Interactive Counters**: Animated statistics revealing upon scroll.
- **Premium Glassmorphism**: Cards and elements styled with a modern glass reflection aesthetic.
- **Fully Responsive**: Optimized for desktops, tablets, and mobile devices.

## Tech Stack

This project is built purely statically with zero dependencies:
- **HTML5** (Semantic structure)
- **CSS3** (Variables, Grid, Flexbox, Animations)
- **Vanilla JavaScript** (DOM manipulation and API logic)

*Note: No frameworks, external CSS libraries (like Tailwind or Bootstrap), or databases were used in the development of this interface.*

## How to Run Locally

Since this is a static website, you can view it by simply double-clicking the `index.html` file in your browser. 

However, for the best experience and to avoid any cross-origin issues with local assets in the future, it is recommended to run a local server.

### Option 1: Using Node.js (Recommended)
If you have Node.js installed, open your terminal in this directory and run:
```bash
npx serve
```
Then, open the provided localhost URL (usually `http://localhost:3000`) in your browser.

### Option 2: Using Python
If you have Python installed, open your terminal in this directory and run:
```bash
python -m http.server 8000
```
Then, go to `http://localhost:8000` in your browser.

### Option 3: VS Code Live Server
If you use Visual Studio Code, simply install the **Live Server** extension, right-click `index.html`, and select **"Open with Live Server"**.

## Design System & Colors
- **Primary Navy**: `#0E2A47`
- **Luxury Gold**: `#C8A96A`
- **Background**: `#F8F7F4`
- **Accent**: `#E5D3A1`
- **Typography**: *Playfair Display* for headings and *Poppins* for body text.

---
*Developed for The Imperial Academy — "Inspiring Excellence. Shaping Global Leaders."*
