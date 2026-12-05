# Jeya Prakash B — Portfolio

React portfolio frontend built with Vite, Tailwind CSS, Motion, and Lucide.

## Development

```powershell
npm install
npm run dev
```

The development server proxies `/api/v1` to the FastAPI backend at
`http://127.0.0.1:8000` to avoid browser cross-origin restrictions. Copy
`.env.example` to `.env` if needed. Set `VITE_API_BASE_URL` to the deployed
backend's `/api/v1` URL for production; the backend must allow the deployed
frontend origin.

## Checks

```powershell
npm run lint
npm run build
```

The portfolio is being developed in milestones. The current frontend includes
responsive navigation and the hero, about, technical skills, experience,
projects, certifications, education, publications, contact, and portfolio
chatbot sections.
