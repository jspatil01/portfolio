# Jayshree Patil - Developer Portfolio

A sleek, modern developer portfolio website designed in **Linear minimalist style** with high contrast, responsive typography, interactive API architecture explorer, dark/light theme switcher, and seamless mobile support.

---

## 🚀 Key Highlights & Features

- **Linear Minimalist Design Aesthetic**:
  - Crisp high-contrast dark mode and clean light mode.
  - Subtle grid patterns and elegant glowing ambient accents.
  - Micro-borders and refined badge typography.
- **Interactive Backend API Sandbox**:
  - Shows simulated Laravel REST API controllers and endpoints for Jayshree's core projects (MCP Platform, ServerAvatar cloud metrics, Ticket dispatching).
  - Demonstrates backend architecture and clean code philosophy immediately.
- **Complete Resume Integration**:
  - **About / Professional Summary**: Highlighting backend strengths, RESTful architecture, and AI-assisted workflows.
  - **Commercial Experience**: ServerAvatar (Jr. Backend Developer), Lynx Softech (Web Developer Intern), Toshal Infotech (Web Designer Intern).
  - **Skill Matrix**: Backend (PHP/Laravel), Databases (MySQL/PostgreSQL), AI Engineering (MCP), DevOps (Ubuntu/Git), Testing (Postman), Frontend (React/Bootstrap/HTML/CSS).
  - **Featured Projects**:
    1. *Model Context Protocol (MCP) Platform* (Full-Stack AI-assisted project)
    2. *ServerAvatar Core SaaS Platform*
    3. *Hosting Customer Portal* (WordPress hosting, backups, billing)
    4. *Enterprise Ticket Support System*
    5. *TexPro Lot Tracking System* (React.js, ASP.NET, PostgreSQL)
  - **Academic Accolades**:
    - B.E. Computer Science: **9.09 CGPA**
    - Diploma in Computer Engineering: **9.69 CGPA**
- **Interactivity & Utilities**:
  - Instant **Dark / Light mode** switcher with `localStorage` memory and system-preference detection.
  - One-click **"Copy Email"** button with animated toast notification.
  - Direct **Contact Form** with automatic `mailto:` client formatting.
  - Direct **Download Resume** button (place your PDF in `assets/Jayshree_Patil_Resume.pdf`).

---

## 📂 Project Directory Structure

```text
Portfolio/
├── index.html                   # Main responsive HTML5 single-page application
├── assets/
│   ├── css/
│   │   └── style.css            # Custom CSS (Linear grid, custom scrollbar, badges)
│   ├── js/
│   │   └── main.js              # Theme switcher, API tabs, copy email, contact form
│   └── Jayshree_Patil_Resume.pdf # Place your resume PDF here for 1-click download
└── README.md                    # Project documentation & deployment guide
```

---

## 💻 How to View & Preview Locally

Because this project uses standard **HTML5 + Tailwind CSS + Vanilla JS**, there are no complex build steps required!

### Option 1: Direct File Open
Double-click `index.html` in your file explorer to open it in Chrome, Edge, Brave, or Firefox.

### Option 2: Live Server / Python
If you prefer running a local development server, run either of these in PowerShell or terminal:

```powershell
# Using Python
python -m http.server 3000

# Using Node.js (npx serve)
npx serve .
```
Then visit `http://localhost:3000` in your web browser.

---

## 🌐 Free 1-Click Deployment Options

### 1. GitHub Pages (Recommended)
1. Initialize git and push to GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial commit of Jayshree Patil portfolio"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<repo-name>.git
   git push -u origin main
   ```
2. In your GitHub repository, navigate to **Settings > Pages**.
3. Under **Build and deployment > Source**, select **Deploy from a branch** and choose `main` / `root`.
4. Your portfolio will be live at `https://<your-username>.github.io/<repo-name>/`!

### 2. Vercel or Netlify
- Drag and drop this folder directly into [Vercel](https://vercel.com) or [Netlify](https://netlify.com) for instant global edge deployment with free HTTPS.

---

## 📝 Customization Tips

1. **Add Your Resume PDF**:
   Save your PDF file as `Jayshree_Patil_Resume.pdf` inside the `assets/` folder so the "Resume (PDF)" download button works right away.
2. **Add GitHub Link**:
   In `index.html`, search for `github` to add your GitHub profile URL alongside your LinkedIn link.
