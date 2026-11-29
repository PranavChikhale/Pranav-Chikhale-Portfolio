# Pranav Chikhale: Django Portfolio
```
python -m venv venv && source venv/bin/activate      # Windows: venv\Scripts\activate
pip install -r requirements.txt
python manage.py runserver
```
Open http://127.0.0.1:8000. Edit your content in `portfolio/views.py` (profile, stats, experience, projects, skills).
Try the terminal on the hero: help, projects, sudo hire-me.
Production: set DEBUG=0 and SECRET_KEY, run `python manage.py collectstatic`, serve static with WhiteNoise or nginx.
