# Java Full Stack Developer — Portfolio Website

A responsive React portfolio with a Spring Boot contact API and MySQL persistence.

## 🌐 Live Portfolio

**[Visit My Portfolio](https://portfolio-application-rho.vercel.app/)**

## Project structure
- `frontend/` — React + Vite portfolio website
- `backend/` — Spring Boot REST API for contact messages
- `database/schema.sql` — MySQL database and table

## 1. Run the frontend
```bash
cd frontend
npm install
npm run dev
```
Open the local URL printed by Vite (usually http://localhost:5173).

## 2. Run the backend
Requirements: Java 17+, Maven, MySQL.

Create the database:
```sql
SOURCE ../database/schema.sql;
```

Set environment variables (or update `backend/src/main/resources/application.properties`):
```bash
export DB_URL=jdbc:mysql://localhost:3306/portfolio_db
export DB_USERNAME=root
export DB_PASSWORD=your_password
```

Start the API:
```bash
cd backend
mvn spring-boot:run
```

API endpoint: `POST http://localhost:8080/api/contact`

Example JSON:
```json
{
  "name": "Asha",
  "email": "asha@example.com",
  "subject": "Job opportunity",
  "message": "I'd like to discuss a role."
}
```

## 3. Personalize before publishing
Update `frontend/src/data/profile.js`:
- Verify name and academic details.
- Replace the sample email, phone, LinkedIn and GitHub URLs.
- Add your real project repository and live-demo URLs.
- Replace the sample profile initials/avatar if desired.

The portfolio content uses the profile information previously shared for the Java Full Stack Developer profile. Contact details and external profile links are placeholders and must be replaced with verified details.

## 4. Build for production
```bash
cd frontend
npm run build
```

Deploy the generated `frontend/dist` folder to Vercel, Netlify, or another static host. Deploy the Spring Boot API separately and configure the frontend API base URL using `VITE_API_BASE_URL`.
