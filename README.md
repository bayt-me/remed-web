# REMED Web

> Official landing page for **REMED** — Offline-First Medication Management.

REMED is developed by the **[ByteMe Team](https://github.com/bayt-me)**.

---

## About REMED

REMED helps patients stay on track with their medication regimens without requiring an active internet connection. Key features include:

- **Offline-First Functionality**: Dose logging, schedules, safety evaluations, and voice/AI features work seamlessly offline.
- **Multi-Sensory Alarms**: Lockscreen alerts with loud audio, haptic feedback, and LED flash powered by Android exact alarms.
- **Drug Safety Checker**: Verifies interactions against 10,000+ Philippine FDA formulations and 130,000+ drug interaction pairs.
- **Prescription Label OCR**: Real-time camera recognition of medication instructions and dosage details.
- **Bilingual Voice Fallback**: Speech-to-text assistance tailored for elderly and accessibility-focused users.
- **Condition Specialization**: Dedicated modules for TB (DOTS streaks), Diabetes (glucose context), and Pregnancy (blood pressure alerts).

---

## Organization & Team

- **Team**: ByteMe Team
- **Official Organization**: [https://github.com/bayt-me](https://github.com/bayt-me)
- **App Repository**: [https://github.com/bayt-me/remed-app](https://github.com/bayt-me/remed-app)

---

## License

This project is **proprietary** and **not open source**.

All rights are reserved by the **ByteMe Team**. Unauthorized copying, modification, redistribution, or reverse engineering of any portion of this project without explicit written permission is strictly prohibited. See [LICENSE](LICENSE) for details.

---

## Development

### Prerequisites

- [Node.js](https://nodejs.org/) (v18+)
- `npm` or `pnpm`

### Setup

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Run linter
npm run lint

# Preview production build
npm run preview
```

---

## Deployment & CI/CD

An automated GitHub Actions workflow is set up at [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) that automatically runs on pushes to `main` and manual triggers (`workflow_dispatch`).

### What the workflow does:
1. Runs code quality checks (`npm run lint`).
2. Builds production static assets (`npm run build`).
3. **GitHub Pages**: Automatically deploys the built bundle directly to GitHub Pages.
4. **External Hosting Platforms (Vercel, Netlify, Render, Cloudflare, etc.)**: If you use an external hosting platform with a Deploy Hook, you can optionally set a repository secret named `DEPLOY_HOOK_URL`. The workflow will trigger the hook automatically whenever a new build is produced.
