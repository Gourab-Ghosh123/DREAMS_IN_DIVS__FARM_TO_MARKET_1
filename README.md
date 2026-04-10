# Project Structure

This project is organized into two main folders:

- `frontend/`: Contains the React JS application.
- `backend/`: Contains the Django backend application.

## Frontend

To run the frontend:

```bash
cd frontend
npm install
npm run dev
```

## Backend

To run the backend (assuming Django is set up):

```bash
cd backend
# Set up Django environment
pip install -r requirements.txt
python manage.py runserver
```

## Notes

- The `.gitignore` is at the root level for the entire project.
- Move your Django codes into the `backend/` folder.