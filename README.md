# CSS Loader Animation — Six Effects

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-blue?style=for-the-badge&logo=github)](https://mrchandrayee.github.io/css-loader-animation-six-effects/)
[![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org) [![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org) [![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](./LICENSE)

Responsive recreation of the uploaded 17.23-second screen recording.

## Loaders shown
1. Ripple — expanding, fading blue rings.
2. Pulse Grid — green 3×3 grid with staggered pulsing.
3. Arc Spinner — green partial circular border rotating.
4. Diamond Orbit — four colored diamond particles rotating.
5. Rotating Square — purple outlined square rotating and scaling.
6. Neon — cyan glowing circular loader pulsing.

## CSS declarations readable in the video

```css
.ripple span {
  border: 4px solid #60a5fa;
  animation: ripple 1.8s infinite;
}

.pulse-grid span {
  animation: gridPulse .9s infinite ease-in-out;
}

.arc {
  border-top-color: #22c55e;
  border-right-color: #22c55e;
  animation: spin .9s linear infinite;
}

.diamond-orbit {
  animation: spin 2s linear infinite;
}

.rot-square {
  border: 5px solid #c084fc;
  animation: rotSquare 1.2s infinite ease-in-out;
}

.neon {
  border: 4px solid #00f7ff;
  box-shadow: 0 0 24px #00f7ff;
  animation: pulse 1s infinite;
}
```

Note: the video visibly shows `.pulse-grid span`, though the preview is made from small grid cells. The project uses semantic `<i>` cells while retaining the extracted selector in this README for reference.

## Project structure
- `index.html` — six loader cards and source-style code panels.
- `style.css` — all loader visuals and keyframes.
- `script.js` — click a card to restart its animation.
- `README.md` — extracted snippets and run instructions.

## Run
Unzip and open `index.html` in a modern browser, or use VS Code Live Server. No dependencies or build step required.

## Source fidelity
The snippets above are transcribed from readable portions of the screen recording. Some code lines are only partly visible; full keyframe definitions and markup are reconstructed to reproduce the six visual effects. This is not claimed to be the exact original source project.

## 👨‍💻 Author

**mrchandrayee** · [GitHub](https://github.com/mrchandrayee)

## 📄 License

[MIT License](./LICENSE)
