# Pranav Chikhale: Django Portfolio
```
python -m venv venv && source venv/bin/activate      # Windows: venv\Scripts\activate
pip install -r requirements.txt
python manage.py runserver
```
Open http://127.0.0.1:8000. Edit your content in `portfolio/views.py` (profile, stats, experience, projects, skills).
Try the terminal on the hero: help, projects, sudo hire-me.
Production: set DEBUG=0 and SECRET_KEY, run `python manage.py collectstatic`, serve static with WhiteNoise or nginx.

## Deploy on Render

1. In Render, choose **New > Blueprint** and connect the `Pranav-Chikhale-Portfolio` GitHub repository.
2. Render will detect `render.yaml`, install the dependencies, collect static files, and start Gunicorn.
3. Open the generated `onrender.com` URL after the first deploy completes.
