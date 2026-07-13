#!/usr/bin/env python3
"""Generate Bhavik Panchal's professional, ATS-friendly CV.
Single column, standard headings, selectable Helvetica text, subtle accent.
All content sourced from the uploaded CV + user-supplied updates. No invented achievements.
"""
from reportlab.lib.pagesizes import A4
from reportlab.lib.units import mm
from reportlab.lib.colors import HexColor
from reportlab.lib.enums import TA_LEFT
from reportlab.platypus import (
    BaseDocTemplate, Frame, PageTemplate, Paragraph, Spacer, Table, TableStyle,
    HRFlowable,
)
from reportlab.lib.styles import ParagraphStyle

INK = HexColor("#141A22")
MUTE = HexColor("#4A5568")
ACCENT = HexColor("#0E7490")   # deep teal — professional nod to the site's cyan
RULE = HexColor("#D7DDE5")

OUT = "public/Bhavik-Panchal-CV.pdf"
M = 15 * mm

doc = BaseDocTemplate(
    OUT, pagesize=A4,
    leftMargin=M, rightMargin=M, topMargin=12 * mm, bottomMargin=12 * mm,
    title="Bhavik Panchal — Senior Software Engineer",
    author="Bhavik Panchal",
    subject="CV — Senior Software Engineer | WordPress · AWS · Linux",
    creator="bhavik.id",
)
W = A4[0] - 2 * M
frame = Frame(M, 12 * mm, W, A4[1] - 25 * mm, leftPadding=0, rightPadding=0, topPadding=0, bottomPadding=0)
doc.addPageTemplates([PageTemplate(id="cv", frames=[frame])])

S = {
    "name": ParagraphStyle("name", fontName="Helvetica-Bold", fontSize=21, leading=24, textColor=INK, spaceAfter=2),
    "role": ParagraphStyle("role", fontName="Helvetica", fontSize=10.5, leading=14, textColor=ACCENT, spaceAfter=4),
    "contact": ParagraphStyle("contact", fontName="Helvetica", fontSize=8.6, leading=12.5, textColor=MUTE),
    "h": ParagraphStyle("h", fontName="Helvetica-Bold", fontSize=9.5, leading=12, textColor=INK, spaceBefore=7, spaceAfter=2),
    "body": ParagraphStyle("body", fontName="Helvetica", fontSize=9.2, leading=12.8, textColor=INK, alignment=TA_LEFT),
    "muted": ParagraphStyle("muted", fontName="Helvetica", fontSize=9.2, leading=12.8, textColor=MUTE),
    "jobco": ParagraphStyle("jobco", fontName="Helvetica-Bold", fontSize=9.6, leading=12.8, textColor=INK),
    "jobrole": ParagraphStyle("jobrole", fontName="Helvetica", fontSize=9.2, leading=12.8, textColor=MUTE),
    "dates": ParagraphStyle("dates", fontName="Helvetica", fontSize=8.8, leading=12.8, textColor=MUTE, alignment=2),
    "skillk": ParagraphStyle("skillk", fontName="Helvetica-Bold", fontSize=8.8, leading=12.6, textColor=INK),
    "skillv": ParagraphStyle("skillv", fontName="Helvetica", fontSize=8.8, leading=12.6, textColor=MUTE),
}

def heading(text):
    return [
        Paragraph(text.upper(), S["h"]),
        HRFlowable(width="100%", thickness=0.8, color=ACCENT, spaceBefore=0, spaceAfter=5),
    ]

story = []

# ---------- header ----------
story.append(Paragraph("BHAVIK PANCHAL", S["name"]))
story.append(Paragraph("Senior Software Engineer — WordPress · AWS · Linux · Performance", S["role"]))
story.append(Paragraph(
    'Ahmedabad, India &nbsp;|&nbsp; +91 8000003814 &nbsp;|&nbsp; '
    '<a href="mailto:hello@bhavik.id" color="#0E7490">hello@bhavik.id</a> &nbsp;|&nbsp; '
    '<a href="https://bhavik.id" color="#0E7490">bhavik.id</a>',
    S["contact"]))
story.append(Paragraph(
    '<a href="https://www.linkedin.com/in/bhavikpanchalofficial/" color="#0E7490">linkedin.com/in/bhavikpanchalofficial</a> &nbsp;|&nbsp; '
    '<a href="https://github.com/beauweb" color="#0E7490">github.com/beauweb</a> &nbsp;|&nbsp; '
    '<a href="https://profiles.wordpress.org/beaubhavik/" color="#0E7490">profiles.wordpress.org/beaubhavik</a>',
    S["contact"]))
story.append(Spacer(1, 3))

# ---------- summary ----------
story += heading("Professional Summary")
story.append(Paragraph(
    "Senior Software Engineer with <b>10+ years of experience</b> building and operating production websites and "
    "enterprise WordPress platforms. Extensive hands-on expertise in <b>AWS and Linux server management</b>, PHP, "
    "CodeIgniter, HTML/CSS, jQuery/JavaScript, AJAX, API integration, responsive design, web security, and database "
    "management. Adept at <b>performance optimization</b> using Google PageSpeed and Core Web Vitals, and skilled with "
    "Elasticsearch, Logstash, Kibana, and Grafana. Author of <b>Frozzer</b>, an update-control plugin published on the "
    "official WordPress.org plugin directory. Proven record of delivering challenging projects, developing custom "
    "plugins, collaborating with clients, and providing technical expertise throughout the project lifecycle.",
    S["body"]))

# ---------- experience ----------
story += heading("Professional Experience")

JOBS = [
    ("BOSC Tech Labs Private Limited", "WordPress Developer", "Gandhinagar, India", "Aug 2025 – Present"),
    ("Beardog Digital, LLC", "Senior Software Engineer", "Ahmedabad, India", "2024 – 2025"),
    ("DRC Systems India Limited", "Senior Software Engineer", "Gandhinagar, India", "2022 – 2024"),
    ("Webslaw India Pvt. Ltd.", "Senior Software Engineer", "Ahmedabad, India", "2020 – 2022"),
    ("TOPS Infosolutions Pvt. Ltd.", "Software Engineer", "Ahmedabad, India", "2019 – 2020"),
    ("Vyomdisk India Pvt. Ltd.", "WordPress Developer", "Ahmedabad, India", "2018 – 2019"),
    ("Samcom Technobrains", "WordPress Developer", "Ahmedabad, India", "2014 – 2018"),
]

rows = []
for co, role, loc, dates in JOBS:
    rows.append([
        Paragraph(co, S["jobco"]),
        Paragraph(dates, S["dates"]),
    ])
    rows.append([
        Paragraph(f"{role} · {loc}", S["jobrole"]),
        Paragraph("", S["dates"]),
    ])

exp = Table(rows, colWidths=[W * 0.72, W * 0.28])
exp.setStyle(TableStyle([
    ("VALIGN", (0, 0), (-1, -1), "TOP"),
    ("TOPPADDING", (0, 0), (-1, -1), 0),
    ("BOTTOMPADDING", (0, 0), (-1, -1), 0),
    ("LEFTPADDING", (0, 0), (-1, -1), 0),
    ("RIGHTPADDING", (0, 0), (-1, -1), 0),
    *[("BOTTOMPADDING", (0, i), (-1, i), 4) for i in range(1, len(rows), 2)],
]))
story.append(exp)

# ---------- open source ----------
story += heading("Open Source")
story.append(Paragraph(
    '<b>Frozzer — Disable Updates &amp; Update Control</b> &nbsp;·&nbsp; WordPress.org plugin author &nbsp;·&nbsp; '
    '<a href="https://wordpress.org/plugins/frozzer/" color="#0E7490">wordpress.org/plugins/frozzer</a>',
    S["body"]))
story.append(Paragraph(
    "Free update-control plugin that freezes WordPress core, plugin, and theme updates — globally or per item — "
    "with an activity log, dashboard status widget, admin-bar indicator, settings export/import, and WP-CLI support. "
    "Built for agencies, developers, and site owners who decide exactly when updates happen.",
    S["muted"]))

# ---------- skills ----------
story += heading("Technical Skills")

SKILLS = [
    ("CMS & Backend", "WordPress (plugin, theme & ecommerce development), PHP, CodeIgniter, Drupal, Node.js, RESTful API development (CRUD, JSON, HTTP)"),
    ("Frontend", "React.js (SPA, components, state & props), JavaScript / jQuery, AJAX, HTML / CSS, responsive design"),
    ("Cloud & Infrastructure", "AWS (EC2, S3, RDS, Lambda, LightSail), Linux server administration, shell scripting, web security, hardware & networking"),
    ("Databases & Monitoring", "MySQL (design, optimization), Elasticsearch, Logstash, Kibana, Grafana"),
    ("Performance", "Google PageSpeed and Core Web Vitals optimization"),
    ("DevOps & Tooling", "Git / GitHub, GitLab CI/CD (continuous integration & deployment)"),
    ("Languages", "English, Hindi, Gujarati (typing accuracy > 95%, speed > 60 WPM)"),
]
skill_rows = [[Paragraph(k, S["skillk"]), Paragraph(v, S["skillv"])] for k, v in SKILLS]
sk = Table(skill_rows, colWidths=[W * 0.24, W * 0.76])
sk.setStyle(TableStyle([
    ("VALIGN", (0, 0), (-1, -1), "TOP"),
    ("TOPPADDING", (0, 0), (-1, -1), 1.5),
    ("BOTTOMPADDING", (0, 0), (-1, -1), 1.5),
    ("LEFTPADDING", (0, 0), (-1, -1), 0),
    ("RIGHTPADDING", (0, 0), (-1, 0), 6),
]))
story.append(sk)

# ---------- education ----------
story += heading("Education")
EDU = [
    ("M.C.A — Gujarat Technological University (GTU), Ahmedabad", "2010 – 2013"),
    ("BCA — Gujarat University (GU), Ahmedabad", "2007 – 2010"),
    ("HSC — Bhavna H.S. Vidhyalay (GSHSEB), Ahmedabad", "2006 – 2007"),
    ("SSC — Bhavna H.S. Vidhyalay (GSEB), Ahmedabad", "2004 – 2005"),
]
edu_rows = [[Paragraph(d, S["body"]), Paragraph(y, S["dates"])] for d, y in EDU]
ed = Table(edu_rows, colWidths=[W * 0.78, W * 0.22])
ed.setStyle(TableStyle([
    ("VALIGN", (0, 0), (-1, -1), "TOP"),
    ("TOPPADDING", (0, 0), (-1, -1), 1),
    ("BOTTOMPADDING", (0, 0), (-1, -1), 1),
    ("LEFTPADDING", (0, 0), (-1, -1), 0),
    ("RIGHTPADDING", (0, 0), (-1, -1), 0),
]))
story.append(ed)

doc.build(story)
print("wrote", OUT)
