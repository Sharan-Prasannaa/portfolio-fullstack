from django.shortcuts import render
from django.http import JsonResponse, FileResponse, Http404

from rest_framework import generics
from .models import *
from .serializers import *
from rest_framework.response import Response
from rest_framework.decorators import api_view

from django.core.mail import send_mail
from django.conf import settings

class AboutView(generics.ListAPIView):
    queryset = About.objects.all()
    serializer_class = AboutSerializer

class SkillView(generics.ListAPIView):
    queryset = Skill.objects.all()
    serializer_class = SkillSerializer

class ExperienceView(generics.ListAPIView):
    queryset = Experience.objects.all()
    serializer_class = ExperienceSerializer

class ProjectView(generics.ListAPIView):
    queryset = Project.objects.all()
    serializer_class = ProjectSerializer

class ContactView(generics.ListAPIView):
    queryset = Contact.objects.all()
    serializer_class = ContactSerializer
    
def latest_resume(request):
    latest = ResumePDF.objects.order_by('-uploaded_at').first()
    if latest:
        url = request.build_absolute_uri(latest.file.url)
    else:
        url = None
    return JsonResponse({'url': url})

def download_resume(request):
    latest = ResumePDF.objects.order_by('-uploaded_at').first()
    if not latest:
        raise Http404("Resume not found")
    # Open the file and force download
    response = FileResponse(latest.file.open('rb'), as_attachment=True, filename="Resume.pdf")
    return response

@api_view(["GET"])
def contact_view(request):
    data = {
        "email": "sharan@gmail.com",
        "github": "https://github.com/sharan",
        "linkedin": "https://linkedin.com/in/sharan",
        "phone": "+917339663090"
    }
    return Response(data)

@api_view(["POST"])
def resume_lead(request):
    data = request.data

    subject = "New Resume Download Request"
    message = f"""
    Name: {data.get('name')}
    Email: {data.get('email')}
    Type: {data.get('type')}
    Company: {data.get('company', 'N/A')}
    Message:
    {data.get('message', '')}
        """

    send_mail(
            subject,
            message,
            settings.DEFAULT_FROM_EMAIL,
            [settings.ADMIN_EMAIL],
            fail_silently=False,
        )

    return Response({"status": "success"})
