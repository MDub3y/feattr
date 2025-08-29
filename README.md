# 📱 Feature Showcase

An interactive **Feature Showcase section** built with **React + TypeScript + TailwindCSS**, styled to mimic an iPhone mockup with sticky scroll behavior and smooth transitions.  
Built with **Bun** for blazing fast installs and dev runtime.

---

## ✨ Features

- 📌 **Sticky scroll behavior** → The showcase locks while you scroll through features.  
- 🎯 **Feature navigation** → Clickable points on the right to activate a feature.  
- ⬅️➡️ **Arrow navigation** → Switch features inside the iPhone mockup.  
- 📱 **Responsive UI** → Optimized for mobile, tablet, and desktop.  
- 🎨 **Polished visuals** → iPhone-style frame with subtle glow and gradient screens.  

---

## 🚀 Getting Started

### 1. Clone the repo
```bash
git clone https://github.com/MDub3y/feattr.git
cd feattr
```

### 2. Install Dependencies
```bash
bun install
```

### 3. Run the development server
```bash
bun dev
```

---

## 🛠️ Tech Stack

- ⚡ **React + TypeScript**
- 🎨 **TailwindCSS**
- 🍞 **Bun** (package manager + runtime)
- 🎭 **Lucide Icons** for arrows

---

## 📱 Responsive Design

- **Desktop** → iPhone mockup on left, clickable feature list on right  
- **Tablet** → Balanced mockup sizing, proper spacing  
- **Mobile** → Vertical layout, tap-friendly navigation  

---

## 🧪 How It Works

1. **Scroll Behavior**
   - The section sticks when entering viewport.
   - Each scroll advances the feature index (1 → 5).
   - After the last feature, normal scroll resumes.

2. **Navigation**
   - Clickable feature points update iPhone + text.
   - Left/right arrows cycle through features seamlessly.

3. **Animation**
   - Smooth fade/slide transitions when switching features.
   - Subtle iPhone glow for a polished UI feel.