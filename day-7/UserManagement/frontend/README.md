# User Management System

React frontend for managing student records through the Express API.

## Run locally

1. Start the backend on port `5000` with MongoDB and the Cloudinary environment variables configured.
2. Install frontend dependencies with `npm install`.
3. Optionally set `VITE_API_URL` to the backend collection endpoint (defaults to `http://localhost:5000/api/users`).
4. Start the frontend with `npm run dev`.

The form sends student fields and an optional image as `multipart/form-data`. Images are limited to 5 MB and are stored by the backend in Cloudinary.

Student deletion remains disabled in the UI because the backend requires an admin role for `DELETE`, but does not currently provide an admin login or authenticated role mechanism.
