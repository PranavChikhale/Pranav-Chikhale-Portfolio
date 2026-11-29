from django.shortcuts import render

# ---- EDIT YOUR CONTENT HERE ----
PROFILE = {
    "name": "Pranav Chikhale",
    "role": "Python Full Stack Developer",
    "tagline": "I build Django products that take real payments, handle real tenants and stay up.",
    "email": "pranavchikhale2002@gmail.com",
    "phone": "8623999920",
    "location": "Pune, India",
    "github": "https://github.com/pranavchikhale",
    "linkedin": "https://www.linkedin.com/in/pranav-chikhale-321603256",
}
STATS = [
    {"n": 3, "label": "months shipping in production"},
    {"n": 2, "label": "payment systems on Razorpay"},
    {"n": 8, "label": "billing flows automated"},
]
EXPERIENCE = {
    "title": "Python Django Developer Intern", "company": "Maviontech Pvt. Ltd.", "period": "Sep 2026 – Nov 2026",
    "product": "VortexGo HRMS, a multi-tenant HR platform",
    "points": [
        "Owned Subscription & Billing: plans, cycles, module entitlements and discounts per tenant.",
        "Razorpay orders, verification and webhooks, with PDF receipts and tax invoices.",
        "Free trials, grace periods, prorated add-ons, and automatic tenant activation on expiry.",
        "UUID token payment links that expire in 24 hours, with HR/Admin-only access.",
    ],
}
PROJECTS = [
    {"name": "VortexGo Billing Engine", "tag": "Internship, production",
     "desc": "Subscription and invoicing engine inside a multi-tenant HRMS. Handles trials, grace, proration and webhooks.",
     "stack": ["Django", "MySQL", "Razorpay", "JS"], "link": ""},
    {"name": "Online Learning Management System", "tag": "Full stack",
     "desc": "Video course platform: admin uploads classes, students pay with Razorpay and only enrolled users can watch.",
     "stack": ["Django", "MySQL", "Bootstrap", "Razorpay"],
     "link": "https://github.com/PranavChikhale/OLSM-Online-Learning-Management-System"},
]
SKILLS = ["Python", "Django", "Django REST Framework", "JWT", "MySQL", "SQLite", "Razorpay", "Flask", "JavaScript",
          "HTML5", "CSS3", "Bootstrap", "Git", "Docker", "Postman", "Linux"]

def home(request):
    return render(request, "index.html", {"p": PROFILE, "stats": STATS, "exp": EXPERIENCE,
                                          "projects": PROJECTS, "skills": SKILLS})
