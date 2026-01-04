from django.urls import path
from .views import *

urlpatterns = [
    path("about/", AboutView.as_view()),
    path("skills/", SkillView.as_view()),
    path("experience/", ExperienceView.as_view()),
    path("projects/", ProjectView.as_view()),
    path("contact/", contact_view, name="contact"),
    path("resume/", latest_resume),
    path('resume/download/', download_resume),
    path("resume-lead/", resume_lead),
]
