# Plan complet pour le développement du backend (Django)

## 1. Structure du projet

```
backend/
│
├── cabinet_medical/              # Dossier du projet principal Django
│   ├── __init__.py
│   ├── asgi.py
│   ├── settings.py              # Configuration du projet
│   ├── urls.py                  # URLs principales du projet
│   └── wsgi.py
│
├── accounts/                    # App pour la gestion des utilisateurs
│   ├── __init__.py
│   ├── admin.py
│   ├── apps.py
│   ├── migrations/
│   ├── models.py                # Modèles d'utilisateurs
│   ├── serializers.py           # Sérialiseurs pour l'API
│   ├── urls.py                  # URLs de l'app accounts
│   └── views.py                 # Vues de l'app accounts
│
├── doctors/                     # App pour la gestion des médecins
│   ├── __init__.py
│   ├── admin.py
│   ├── apps.py
│   ├── migrations/
│   ├── models.py                # Modèles pour les médecins
│   ├── serializers.py           # Sérialiseurs pour l'API
│   ├── urls.py                  # URLs de l'app doctors
│   └── views.py                 # Vues de l'app doctors
│
├── appointments/                # App pour la gestion des rendez-vous
│   ├── __init__.py
│   ├── admin.py
│   ├── apps.py
│   ├── migrations/
│   ├── models.py                # Modèles pour les rendez-vous
│   ├── serializers.py           # Sérialiseurs pour l'API
│   ├── urls.py                  # URLs de l'app appointments
│   └── views.py                 # Vues de l'app appointments
│
├── contact/                     # App pour la gestion des contacts et messages
│   ├── __init__.py
│   ├── admin.py
│   ├── apps.py
│   ├── migrations/
│   ├── models.py                # Modèles pour les messages de contact
│   ├── serializers.py           # Sérialiseurs pour l'API
│   ├── urls.py                  # URLs de l'app contact
│   └── views.py                 # Vues de l'app contact
│
├── media/                       # Stockage des fichiers média (images, etc.)
│
├── static/                      # Fichiers statiques
│
├── requirements.txt             # Liste des dépendances
│
└── manage.py                    # Script de gestion Django
```

## 2. Installation et configuration initiale

### Installations requises
```bash
# Créer un environnement virtuel
python -m venv env

# Activer l'environnement virtuel
# Sur Windows
.\env\Scripts\activate

# Installer les dépendances
pip install django
pip install djangorestframework
pip install django-cors-headers
pip install pillow  # Pour la gestion des images
pip install python-decouple  # Pour la gestion des variables d'environnement
pip install djoser  # Pour l'authentification
pip install djangorestframework-simplejwt  # Pour les tokens JWT

# Sauvegarder les dépendances
pip freeze > requirements.txt
```

### Création du projet
```bash
django-admin startproject cabinet_medical .
```

### Création des applications
```bash
python manage.py startapp accounts
python manage.py startapp doctors
python manage.py startapp appointments
python manage.py startapp contact
```

## 3. Configuration du projet (settings.py)

```python
# Applications installées
INSTALLED_APPS = [
    # Applications Django
    'django.contrib.admin',
    'django.contrib.auth',
    'django.contrib.contenttypes',
    'django.contrib.sessions',
    'django.contrib.messages',
    'django.contrib.staticfiles',
    
    # Applications tierces
    'rest_framework',
    'corsheaders',
    'djoser',
    'rest_framework_simplejwt',
    
    # Nos applications
    'accounts',
    'doctors',
    'appointments',
    'contact',
]

# Configuration CORS
MIDDLEWARE = [
    'corsheaders.middleware.CorsMiddleware',
    # Autres middleware...
]

CORS_ALLOWED_ORIGINS = [
    "http://localhost:3000",  # Frontend Next.js en développement
    # Ajouter d'autres origines au besoin
]

# Configuration REST Framework
REST_FRAMEWORK = {
    'DEFAULT_AUTHENTICATION_CLASSES': (
        'rest_framework_simplejwt.authentication.JWTAuthentication',
    ),
    'DEFAULT_PERMISSION_CLASSES': [
        'rest_framework.permissions.IsAuthenticated',
    ],
}

# Configuration de l'authentification JWT
SIMPLE_JWT = {
    'AUTH_HEADER_TYPES': ('JWT',),
    'ACCESS_TOKEN_LIFETIME': timedelta(days=1),
    'REFRESH_TOKEN_LIFETIME': timedelta(days=7),
}

# Configuration des fichiers statiques et médias
STATIC_URL = '/static/'
STATIC_ROOT = os.path.join(BASE_DIR, 'static')

MEDIA_URL = '/media/'
MEDIA_ROOT = os.path.join(BASE_DIR, 'media')
```

## 4. Modèles de données

### Accounts (accounts/models.py)

```python
from django.db import models
from django.contrib.auth.models import AbstractUser, BaseUserManager

class UserManager(BaseUserManager):
    def create_user(self, email, password=None, **extra_fields):
        if not email:
            raise ValueError('L\'adresse email est obligatoire')
        email = self.normalize_email(email)
        user = self.model(email=email, **extra_fields)
        user.set_password(password)
        user.save(using=self._db)
        return user

    def create_superuser(self, email, password=None, **extra_fields):
        extra_fields.setdefault('is_staff', True)
        extra_fields.setdefault('is_superuser', True)
        return self.create_user(email, password, **extra_fields)

class User(AbstractUser):
    USER_TYPE_CHOICES = (
        ('patient', 'Patient'),
        ('doctor', 'Doctor'),
        ('staff', 'Staff'),
    )
    
    email = models.EmailField(unique=True)
    user_type = models.CharField(max_length=10, choices=USER_TYPE_CHOICES, default='patient')
    profile_image = models.ImageField(upload_to='profile_images/', null=True, blank=True)
    phone_number = models.CharField(max_length=15, null=True, blank=True)
    address = models.TextField(null=True, blank=True)
    
    USERNAME_FIELD = 'email'
    REQUIRED_FIELDS = ['username', 'first_name', 'last_name']
    
    objects = UserManager()
    
    def __str__(self):
        return f"{self.first_name} {self.last_name}"
```

### Doctors (doctors/models.py)

```python
from django.db import models
from accounts.models import User

class Specialty(models.Model):
    name = models.CharField(max_length=100)
    description = models.TextField(blank=True, null=True)
    icon = models.CharField(max_length=50, blank=True, null=True)  # Nom de l'icône (ex: "Heart", "Brain")
    
    def __str__(self):
        return self.name
    
    class Meta:
        verbose_name_plural = "Specialties"

class Doctor(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='doctor_profile')
    specialty = models.ForeignKey(Specialty, on_delete=models.PROTECT, related_name='doctors')
    bio = models.TextField()
    years_of_experience = models.PositiveIntegerField(default=0)
    languages = models.CharField(max_length=255, blank=True, null=True)  # "Arabic, French, English"
    consultation_fee = models.DecimalField(max_digits=10, decimal_places=2)
    is_available = models.BooleanField(default=True)
    avg_rating = models.DecimalField(max_digits=3, decimal_places=2, default=0.0)
    reviews_count = models.PositiveIntegerField(default=0)
    slug = models.SlugField(unique=True)
    
    def __str__(self):
        return f"Dr. {self.user.first_name} {self.user.last_name}"

class DoctorEducation(models.Model):
    doctor = models.ForeignKey(Doctor, on_delete=models.CASCADE, related_name='education')
    institution = models.CharField(max_length=255)
    degree = models.CharField(max_length=255)
    year_completed = models.PositiveIntegerField()
    description = models.TextField(blank=True, null=True)
    
    def __str__(self):
        return f"{self.degree} - {self.institution}"

class DoctorExperience(models.Model):
    doctor = models.ForeignKey(Doctor, on_delete=models.CASCADE, related_name='experience')
    hospital = models.CharField(max_length=255)
    position = models.CharField(max_length=255)
    start_year = models.PositiveIntegerField()
    end_year = models.PositiveIntegerField(null=True, blank=True)  # Null si emploi actuel
    is_current = models.BooleanField(default=False)
    description = models.TextField(blank=True, null=True)
    
    def __str__(self):
        return f"{self.position} at {self.hospital}"

class DoctorService(models.Model):
    doctor = models.ForeignKey(Doctor, on_delete=models.CASCADE, related_name='services')
    name = models.CharField(max_length=255)
    description = models.TextField()
    price = models.DecimalField(max_digits=10, decimal_places=2, null=True, blank=True)
    
    def __str__(self):
        return self.name

class DoctorReview(models.Model):
    doctor = models.ForeignKey(Doctor, on_delete=models.CASCADE, related_name='reviews')
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    rating = models.PositiveSmallIntegerField()  # 1-5
    comment = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)
    
    def __str__(self):
        return f"Review for {self.doctor} by {self.user}"
    
    class Meta:
        unique_together = ['doctor', 'user']  # Un utilisateur ne peut laisser qu'un seul avis par médecin
```

### Appointments (appointments/models.py)

```python
from django.db import models
from accounts.models import User
from doctors.models import Doctor, DoctorService

class Schedule(models.Model):
    doctor = models.ForeignKey(Doctor, on_delete=models.CASCADE, related_name='schedules')
    day_of_week = models.PositiveSmallIntegerField()  # 0-6 (lundi-dimanche)
    start_time = models.TimeField()
    end_time = models.TimeField()
    is_available = models.BooleanField(default=True)
    
    def __str__(self):
        days = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi', 'Dimanche']
        return f"{self.doctor} - {days[self.day_of_week]} ({self.start_time} - {self.end_time})"
    
    class Meta:
        unique_together = ['doctor', 'day_of_week', 'start_time']

class TimeSlot(models.Model):
    doctor = models.ForeignKey(Doctor, on_delete=models.CASCADE, related_name='time_slots')
    date = models.DateField()
    start_time = models.TimeField()
    end_time = models.TimeField()
    is_available = models.BooleanField(default=True)
    
    def __str__(self):
        return f"{self.doctor} - {self.date} ({self.start_time} - {self.end_time})"
    
    class Meta:
        unique_together = ['doctor', 'date', 'start_time']

class Appointment(models.Model):
    STATUS_CHOICES = (
        ('pending', 'En attente'),
        ('confirmed', 'Confirmé'),
        ('canceled', 'Annulé'),
        ('completed', 'Terminé'),
    )
    
    patient = models.ForeignKey(User, on_delete=models.CASCADE, related_name='appointments')
    doctor = models.ForeignKey(Doctor, on_delete=models.CASCADE, related_name='appointments')
    service = models.ForeignKey(DoctorService, on_delete=models.SET_NULL, null=True, blank=True)
    date = models.DateField()
    start_time = models.TimeField()
    end_time = models.TimeField()
    status = models.CharField(max_length=10, choices=STATUS_CHOICES, default='pending')
    reason = models.TextField()
    notes = models.TextField(blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    def __str__(self):
        return f"{self.patient} avec {self.doctor} le {self.date} à {self.start_time}"
```

### Contact (contact/models.py)

```python
from django.db import models

class ContactMessage(models.Model):
    name = models.CharField(max_length=100)
    email = models.EmailField()
    subject = models.CharField(max_length=200)
    message = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)
    is_read = models.BooleanField(default=False)
    
    def __str__(self):
        return f"{self.name} - {self.subject}"
```

## 5. Sérialiseurs pour l'API REST

### Accounts (accounts/serializers.py)

```python
from rest_framework import serializers
from .models import User
from django.contrib.auth.password_validation import validate_password

class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['id', 'email', 'username', 'first_name', 'last_name', 'user_type', 
                 'profile_image', 'phone_number', 'address']
        read_only_fields = ['id']

class UserCreateSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, required=True, validators=[validate_password])
    password_confirm = serializers.CharField(write_only=True, required=True)
    
    class Meta:
        model = User
        fields = ['id', 'email', 'username', 'first_name', 'last_name', 'password', 'password_confirm',
                 'user_type', 'profile_image', 'phone_number', 'address']
        read_only_fields = ['id']
        
    def validate(self, data):
        if data['password'] != data['password_confirm']:
            raise serializers.ValidationError("Les mots de passe ne correspondent pas.")
        return data
        
    def create(self, validated_data):
        validated_data.pop('password_confirm')
        user = User.objects.create_user(**validated_data)
        return user
```

### Doctors (doctors/serializers.py)

```python
from rest_framework import serializers
from .models import Doctor, Specialty, DoctorEducation, DoctorExperience, DoctorService, DoctorReview
from accounts.serializers import UserSerializer

class SpecialtySerializer(serializers.ModelSerializer):
    class Meta:
        model = Specialty
        fields = '__all__'

class DoctorEducationSerializer(serializers.ModelSerializer):
    class Meta:
        model = DoctorEducation
        fields = '__all__'
        read_only_fields = ['id', 'doctor']

class DoctorExperienceSerializer(serializers.ModelSerializer):
    class Meta:
        model = DoctorExperience
        fields = '__all__'
        read_only_fields = ['id', 'doctor']

class DoctorServiceSerializer(serializers.ModelSerializer):
    class Meta:
        model = DoctorService
        fields = '__all__'
        read_only_fields = ['id', 'doctor']

class DoctorReviewSerializer(serializers.ModelSerializer):
    user_name = serializers.SerializerMethodField()
    
    class Meta:
        model = DoctorReview
        fields = ['id', 'doctor', 'user', 'user_name', 'rating', 'comment', 'created_at']
        read_only_fields = ['id', 'user', 'created_at']
        
    def get_user_name(self, obj):
        return f"{obj.user.first_name} {obj.user.last_name}"

class DoctorListSerializer(serializers.ModelSerializer):
    specialty_name = serializers.CharField(source='specialty.name', read_only=True)
    doctor_name = serializers.SerializerMethodField()
    
    class Meta:
        model = Doctor
        fields = ['id', 'user', 'specialty', 'specialty_name', 'doctor_name', 'years_of_experience', 
                 'languages', 'is_available', 'avg_rating', 'reviews_count', 'slug']
        
    def get_doctor_name(self, obj):
        return f"Dr. {obj.user.first_name} {obj.user.last_name}"

class DoctorDetailSerializer(serializers.ModelSerializer):
    user = UserSerializer(read_only=True)
    specialty = SpecialtySerializer(read_only=True)
    education = DoctorEducationSerializer(many=True, read_only=True)
    experience = DoctorExperienceSerializer(many=True, read_only=True)
    services = DoctorServiceSerializer(many=True, read_only=True)
    reviews = DoctorReviewSerializer(many=True, read_only=True)
    
    class Meta:
        model = Doctor
        fields = ['id', 'user', 'specialty', 'bio', 'years_of_experience', 'languages',
                 'consultation_fee', 'is_available', 'avg_rating', 'reviews_count',
                 'education', 'experience', 'services', 'reviews', 'slug']
```

### Appointments (appointments/serializers.py)

```python
from rest_framework import serializers
from .models import Schedule, TimeSlot, Appointment
from doctors.serializers import DoctorListSerializer
from doctors.models import DoctorService

class ScheduleSerializer(serializers.ModelSerializer):
    class Meta:
        model = Schedule
        fields = '__all__'
        read_only_fields = ['id']

class TimeSlotSerializer(serializers.ModelSerializer):
    class Meta:
        model = TimeSlot
        fields = '__all__'
        read_only_fields = ['id']

class AppointmentCreateSerializer(serializers.ModelSerializer):
    class Meta:
        model = Appointment
        fields = ['doctor', 'service', 'date', 'start_time', 'end_time', 'reason']
        
    def validate(self, data):
        # Vérification de la disponibilité du créneau horaire
        doctor = data['doctor']
        date = data['date']
        start_time = data['start_time']
        
        # Vérifier si le créneau existe et est disponible
        try:
            time_slot = TimeSlot.objects.get(
                doctor=doctor, 
                date=date, 
                start_time=start_time, 
                is_available=True
            )
        except TimeSlot.DoesNotExist:
            raise serializers.ValidationError("Ce créneau horaire n'est pas disponible.")
            
        # Vérifier si le service appartient bien au médecin
        if 'service' in data and data['service']:
            service = data['service']
            if service.doctor.id != doctor.id:
                raise serializers.ValidationError("Ce service n'est pas proposé par ce médecin.")
                
        return data
        
    def create(self, validated_data):
        # Marquer le créneau horaire comme non disponible
        doctor = validated_data['doctor']
        date = validated_data['date']
        start_time = validated_data['start_time']
        
        time_slot = TimeSlot.objects.get(
            doctor=doctor, 
            date=date, 
            start_time=start_time
        )
        time_slot.is_available = False
        time_slot.save()
        
        # Définir le patient comme l'utilisateur actuel
        request = self.context.get('request')
        validated_data['patient'] = request.user
        
        return super().create(validated_data)

class AppointmentListSerializer(serializers.ModelSerializer):
    doctor_name = serializers.SerializerMethodField()
    patient_name = serializers.SerializerMethodField()
    service_name = serializers.SerializerMethodField()
    status_display = serializers.CharField(source='get_status_display', read_only=True)
    
    class Meta:
        model = Appointment
        fields = ['id', 'patient', 'patient_name', 'doctor', 'doctor_name', 'service', 
                 'service_name', 'date', 'start_time', 'end_time', 'status', 'status_display']
        
    def get_doctor_name(self, obj):
        return f"Dr. {obj.doctor.user.first_name} {obj.doctor.user.last_name}"
        
    def get_patient_name(self, obj):
        return f"{obj.patient.first_name} {obj.patient.last_name}"
        
    def get_service_name(self, obj):
        if obj.service:
            return obj.service.name
        return None

class AppointmentDetailSerializer(serializers.ModelSerializer):
    doctor = DoctorListSerializer(read_only=True)
    service_name = serializers.SerializerMethodField()
    status_display = serializers.CharField(source='get_status_display', read_only=True)
    
    class Meta:
        model = Appointment
        fields = '__all__'
        read_only_fields = ['id', 'patient', 'doctor', 'date', 'start_time', 'end_time', 'created_at', 'updated_at']
        
    def get_service_name(self, obj):
        if obj.service:
            return obj.service.name
        return None
```

### Contact (contact/serializers.py)

```python
from rest_framework import serializers
from .models import ContactMessage

class ContactMessageSerializer(serializers.ModelSerializer):
    class Meta:
        model = ContactMessage
        fields = ['id', 'name', 'email', 'subject', 'message', 'created_at', 'is_read']
        read_only_fields = ['id', 'created_at', 'is_read']
```

## 6. Vues et endpoints API

### URLs du projet principal (cabinet_medical/urls.py)

```python
from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/accounts/', include('accounts.urls')),
    path('api/doctors/', include('doctors.urls')),
    path('api/appointments/', include('appointments.urls')),
    path('api/contact/', include('contact.urls')),
    path('api/auth/', include('djoser.urls')),
    path('api/auth/', include('djoser.urls.jwt')),
]

# Ajout des URLs pour les fichiers statiques et médias
if settings.DEBUG:
    urlpatterns += static(settings.STATIC_URL, document_root=settings.STATIC_ROOT)
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
```

### Accounts (accounts/views.py et accounts/urls.py)

```python
# accounts/views.py
from rest_framework import generics, permissions, status
from rest_framework.response import Response
from rest_framework.views import APIView
from .models import User
from .serializers import UserSerializer, UserCreateSerializer

class UserRegistrationView(generics.CreateAPIView):
    queryset = User.objects.all()
    permission_classes = [permissions.AllowAny]
    serializer_class = UserCreateSerializer

class UserProfileView(generics.RetrieveUpdateAPIView):
    queryset = User.objects.all()
    serializer_class = UserSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_object(self):
        return self.request.user
```

```python
# accounts/urls.py
from django.urls import path
from .views import UserRegistrationView, UserProfileView

urlpatterns = [
    path('register/', UserRegistrationView.as_view(), name='user-register'),
    path('profile/', UserProfileView.as_view(), name='user-profile'),
]
```

### Doctors (doctors/views.py et doctors/urls.py)

```python
# doctors/views.py
from rest_framework import generics, permissions, filters
from django_filters.rest_framework import DjangoFilterBackend
from .models import Doctor, Specialty, DoctorEducation, DoctorExperience, DoctorService, DoctorReview
from .serializers import (
    DoctorListSerializer, DoctorDetailSerializer, SpecialtySerializer, 
    DoctorEducationSerializer, DoctorExperienceSerializer, 
    DoctorServiceSerializer, DoctorReviewSerializer
)

class SpecialtyListView(generics.ListAPIView):
    queryset = Specialty.objects.all()
    serializer_class = SpecialtySerializer
    permission_classes = [permissions.AllowAny]

class DoctorListView(generics.ListAPIView):
    queryset = Doctor.objects.filter(is_available=True)
    serializer_class = DoctorListSerializer
    permission_classes = [permissions.AllowAny]
    filter_backends = [DjangoFilterBackend, filters.SearchFilter]
    filterset_fields = ['specialty', 'languages', 'years_of_experience']
    search_fields = ['user__first_name', 'user__last_name', 'bio']

class DoctorDetailView(generics.RetrieveAPIView):
    queryset = Doctor.objects.all()
    serializer_class = DoctorDetailSerializer
    permission_classes = [permissions.AllowAny]
    lookup_field = 'slug'

class DoctorReviewCreateView(generics.CreateAPIView):
    queryset = DoctorReview.objects.all()
    serializer_class = DoctorReviewSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def perform_create(self, serializer):
        doctor_id = self.kwargs.get('doctor_id')
        doctor = Doctor.objects.get(id=doctor_id)
        serializer.save(user=self.request.user, doctor=doctor)
        
        # Mettre à jour la note moyenne du médecin
        reviews = DoctorReview.objects.filter(doctor=doctor)
        avg_rating = sum([review.rating for review in reviews]) / len(reviews)
        doctor.avg_rating = avg_rating
        doctor.reviews_count = len(reviews)
        doctor.save()
```

```python
# doctors/urls.py
from django.urls import path
from .views import SpecialtyListView, DoctorListView, DoctorDetailView, DoctorReviewCreateView

urlpatterns = [
    path('specialties/', SpecialtyListView.as_view(), name='specialty-list'),
    path('', DoctorListView.as_view(), name='doctor-list'),
    path('<slug:slug>/', DoctorDetailView.as_view(), name='doctor-detail'),
    path('<int:doctor_id>/reviews/', DoctorReviewCreateView.as_view(), name='doctor-review-create'),
]
```

### Appointments (appointments/views.py et appointments/urls.py)

```python
# appointments/views.py
from rest_framework import generics, permissions, status
from rest_framework.response import Response
from django.shortcuts import get_object_or_404
from .models import Schedule, TimeSlot, Appointment
from doctors.models import Doctor
from .serializers import (
    ScheduleSerializer, TimeSlotSerializer, 
    AppointmentCreateSerializer, AppointmentListSerializer, AppointmentDetailSerializer
)
from datetime import date

class DoctorScheduleView(generics.ListAPIView):
    serializer_class = ScheduleSerializer
    permission_classes = [permissions.AllowAny]
    
    def get_queryset(self):
        doctor_id = self.kwargs.get('doctor_id')
        return Schedule.objects.filter(doctor_id=doctor_id, is_available=True)

class AvailableTimeSlotsView(generics.ListAPIView):
    serializer_class = TimeSlotSerializer
    permission_classes = [permissions.AllowAny]
    
    def get_queryset(self):
        doctor_id = self.kwargs.get('doctor_id')
        selected_date = self.request.query_params.get('date', date.today())
        return TimeSlot.objects.filter(
            doctor_id=doctor_id,
            date=selected_date,
            is_available=True
        ).order_by('start_time')

class AppointmentCreateView(generics.CreateAPIView):
    serializer_class = AppointmentCreateSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_serializer_context(self):
        context = super().get_serializer_context()
        context.update({"request": self.request})
        return context

class PatientAppointmentListView(generics.ListAPIView):
    serializer_class = AppointmentListSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        return Appointment.objects.filter(patient=self.request.user).order_by('-date', 'start_time')

class AppointmentDetailView(generics.RetrieveUpdateAPIView):
    serializer_class = AppointmentDetailSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        if self.request.user.user_type == 'doctor':
            doctor = Doctor.objects.get(user=self.request.user)
            return Appointment.objects.filter(doctor=doctor)
        else:
            return Appointment.objects.filter(patient=self.request.user)
    
    def update(self, request, *args, **kwargs):
        partial = kwargs.pop('partial', False)
        instance = self.get_object()
        
        # Seul le statut peut être mis à jour après la création
        if 'status' in request.data:
            serializer = self.get_serializer(instance, data={'status': request.data['status']}, partial=True)
            serializer.is_valid(raise_exception=True)
            self.perform_update(serializer)
            return Response(serializer.data)
        else:
            return Response(
                {"detail": "Seul le statut peut être mis à jour."},
                status=status.HTTP_400_BAD_REQUEST
            )

class DoctorAppointmentListView(generics.ListAPIView):
    serializer_class = AppointmentListSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        if self.request.user.user_type != 'doctor':
            return Appointment.objects.none()
            
        try:
            doctor = Doctor.objects.get(user=self.request.user)
            return Appointment.objects.filter(doctor=doctor).order_by('-date', 'start_time')
        except Doctor.DoesNotExist:
            return Appointment.objects.none()
```

```python
# appointments/urls.py
from django.urls import path
from .views import (
    DoctorScheduleView, AvailableTimeSlotsView, 
    AppointmentCreateView, PatientAppointmentListView, 
    AppointmentDetailView, DoctorAppointmentListView
)

urlpatterns = [
    path('doctor/<int:doctor_id>/schedule/', DoctorScheduleView.as_view(), name='doctor-schedule'),
    path('doctor/<int:doctor_id>/timeslots/', AvailableTimeSlotsView.as_view(), name='available-timeslots'),
    path('create/', AppointmentCreateView.as_view(), name='appointment-create'),
    path('my-appointments/', PatientAppointmentListView.as_view(), name='patient-appointments'),
    path('doctor-appointments/', DoctorAppointmentListView.as_view(), name='doctor-appointments'),
    path('<int:pk>/', AppointmentDetailView.as_view(), name='appointment-detail'),
]
```

### Contact (contact/views.py et contact/urls.py)

```python
# contact/views.py
from rest_framework import generics, permissions, status
from rest_framework.response import Response
from .models import ContactMessage
from .serializers import ContactMessageSerializer

class ContactMessageCreateView(generics.CreateAPIView):
    queryset = ContactMessage.objects.all()
    serializer_class = ContactMessageSerializer
    permission_classes = [permissions.AllowAny]

class ContactMessageListView(generics.ListAPIView):
    queryset = ContactMessage.objects.all().order_by('-created_at')
    serializer_class = ContactMessageSerializer
    permission_classes = [permissions.IsAdminUser]

class ContactMessageDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = ContactMessage.objects.all()
    serializer_class = ContactMessageSerializer
    permission_classes = [permissions.IsAdminUser]
    
    def update(self, request, *args, **kwargs):
        instance = self.get_object()
        instance.is_read = True
        instance.save()
        serializer = self.get_serializer(instance)
        return Response(serializer.data)
```

```python
# contact/urls.py
from django.urls import path
from .views import ContactMessageCreateView, ContactMessageListView, ContactMessageDetailView

urlpatterns = [
    path('', ContactMessageCreateView.as_view(), name='contact-create'),
    path('messages/', ContactMessageListView.as_view(), name='contact-list'),
    path('messages/<int:pk>/', ContactMessageDetailView.as_view(), name='contact-detail'),
]
```

## 7. Administration Django (admin.py pour chaque app)

### Accounts (accounts/admin.py)

```python
from django.contrib import admin
from django.contrib.auth.admin import UserAdmin
from .models import User

@admin.register(User)
class CustomUserAdmin(UserAdmin):
    list_display = ('email', 'username', 'first_name', 'last_name', 'user_type', 'is_staff', 'is_active')
    list_filter = ('user_type', 'is_active', 'is_staff')
    search_fields = ('email', 'username', 'first_name', 'last_name')
    ordering = ('email',)
    
    fieldsets = (
        (None, {'fields': ('email', 'password')}),
        ('Personal info', {'fields': ('username', 'first_name', 'last_name', 'profile_image')}),
        ('Contact', {'fields': ('phone_number', 'address')}),
        ('Permissions', {'fields': ('user_type', 'is_active', 'is_staff', 'is_superuser', 'groups', 'user_permissions')}),
        ('Important dates', {'fields': ('last_login', 'date_joined')}),
    )
    
    add_fieldsets = (
        (None, {
            'classes': ('wide',),
            'fields': ('email', 'username', 'password1', 'password2', 'user_type', 'is_active', 'is_staff'),
        }),
    )
```

### Doctors (doctors/admin.py)

```python
from django.contrib import admin
from .models import Doctor, Specialty, DoctorEducation, DoctorExperience, DoctorService, DoctorReview

class DoctorEducationInline(admin.TabularInline):
    model = DoctorEducation
    extra = 1

class DoctorExperienceInline(admin.TabularInline):
    model = DoctorExperience
    extra = 1

class DoctorServiceInline(admin.TabularInline):
    model = DoctorService
    extra = 1

class DoctorReviewInline(admin.TabularInline):
    model = DoctorReview
    extra = 0
    readonly_fields = ('user', 'rating', 'comment', 'created_at')

@admin.register(Specialty)
class SpecialtyAdmin(admin.ModelAdmin):
    list_display = ('name', 'description')
    search_fields = ('name',)

@admin.register(Doctor)
class DoctorAdmin(admin.ModelAdmin):
    list_display = ('get_full_name', 'specialty', 'years_of_experience', 'is_available', 'avg_rating')
    list_filter = ('specialty', 'is_available')
    search_fields = ('user__first_name', 'user__last_name', 'bio')
    prepopulated_fields = {'slug': ('user__first_name', 'user__last_name')}
    inlines = [DoctorEducationInline, DoctorExperienceInline, DoctorServiceInline, DoctorReviewInline]
    
    def get_full_name(self, obj):
        return f"Dr. {obj.user.first_name} {obj.user.last_name}"
    get_full_name.short_description = 'Nom'
```

### Appointments (appointments/admin.py)

```python
from django.contrib import admin
from .models import Schedule, TimeSlot, Appointment

@admin.register(Schedule)
class ScheduleAdmin(admin.ModelAdmin):
    list_display = ('doctor', 'get_day_name', 'start_time', 'end_time', 'is_available')
    list_filter = ('day_of_week', 'is_available', 'doctor')
    
    def get_day_name(self, obj):
        days = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi', 'Dimanche']
        return days[obj.day_of_week]
    get_day_name.short_description = 'Jour'

@admin.register(TimeSlot)
class TimeSlotAdmin(admin.ModelAdmin):
    list_display = ('doctor', 'date', 'start_time', 'end_time', 'is_available')
    list_filter = ('date', 'is_available', 'doctor')
    date_hierarchy = 'date'

@admin.register(Appointment)
class AppointmentAdmin(admin.ModelAdmin):
    list_display = ('patient', 'doctor', 'date', 'start_time', 'end_time', 'status')
    list_filter = ('status', 'date', 'doctor')
    search_fields = ('patient__first_name', 'patient__last_name', 'doctor__user__first_name', 'doctor__user__last_name')
    date_hierarchy = 'date'
    readonly_fields = ('created_at', 'updated_at')
```

### Contact (contact/admin.py)

```python
from django.contrib import admin
from .models import ContactMessage

@admin.register(ContactMessage)
class ContactMessageAdmin(admin.ModelAdmin):
    list_display = ('name', 'email', 'subject', 'created_at', 'is_read')
    list_filter = ('is_read', 'created_at')
    search_fields = ('name', 'email', 'subject', 'message')
    readonly_fields = ('created_at',)
    
    def mark_as_read(self, request, queryset):
        queryset.update(is_read=True)
    mark_as_read.short_description = "Marquer comme lu"
    
    actions = ['mark_as_read']
```

## 8. Gestion des médias et fichiers statiques

### Fichiers statiques et médias (cabinet_medical/settings.py)

```python
# Configuration des fichiers statiques et médias
STATIC_URL = '/static/'
STATIC_ROOT = os.path.join(BASE_DIR, 'static')

MEDIA_URL = '/media/'
MEDIA_ROOT = os.path.join(BASE_DIR, 'media')

# Configuration pour les fichiers uploadés
DEFAULT_FILE_STORAGE = 'django.core.files.storage.FileSystemStorage'
```

## 9. Sécurité et configuration

### Protection CSRF

```python
# cabinet_medical/settings.py
MIDDLEWARE = [
    # ...
    'django.middleware.csrf.CsrfViewMiddleware',
    # ...
]

CSRF_COOKIE_SECURE = True  # En production
```

### Configuration CORS

```python
# cabinet_medical/settings.py
MIDDLEWARE = [
    'corsheaders.middleware.CorsMiddleware',
    # Autres middleware...
]

CORS_ALLOWED_ORIGINS = [
    "http://localhost:3000",  # Frontend Next.js en développement
    # Ajouter votre domaine de production ici
]
```

### JWT et authentification

```python
# cabinet_medical/settings.py
from datetime import timedelta

REST_FRAMEWORK = {
    'DEFAULT_AUTHENTICATION_CLASSES': (
        'rest_framework_simplejwt.authentication.JWTAuthentication',
    ),
}

SIMPLE_JWT = {
    'AUTH_HEADER_TYPES': ('JWT',),
    'ACCESS_TOKEN_LIFETIME': timedelta(days=1),
    'REFRESH_TOKEN_LIFETIME': timedelta(days=7),
    'ROTATE_REFRESH_TOKENS': True,
    'BLACKLIST_AFTER_ROTATION': True,
}

# Configuration Djoser
DJOSER = {
    'LOGIN_FIELD': 'email',
    'USER_CREATE_PASSWORD_RETYPE': True,
    'ACTIVATION_URL': 'activate/{uid}/{token}',
    'PASSWORD_RESET_CONFIRM_URL': 'password-reset/{uid}/{token}',
    'SEND_ACTIVATION_EMAIL': True,
    'PASSWORD_RESET_CONFIRM_RETYPE': True,
    'SERIALIZERS': {
        'user_create': 'accounts.serializers.UserCreateSerializer',
        'user': 'accounts.serializers.UserSerializer',
    },
}
```

## 10. Migrations et déploiement

### Migrations

```bash
# Créer les migrations pour chaque application
python manage.py makemigrations accounts
python manage.py makemigrations doctors
python manage.py makemigrations appointments
python manage.py makemigrations contact

# Appliquer les migrations
python manage.py migrate
```

### Création d'un superutilisateur

```bash
# Créer un superutilisateur pour l'administration
python manage.py createsuperuser
```

### Tests

```python
# Exemple de test pour l'API doctors
from django.test import TestCase
from django.urls import reverse
from rest_framework.test import APIClient
from rest_framework import status
from accounts.models import User
from doctors.models import Doctor, Specialty

class DoctorAPITestCase(TestCase):
    def setUp(self):
        # Créer un utilisateur pour les tests
        self.user = User.objects.create_user(
            username="testuser",
            email="test@example.com",
            password="testpass123",
            first_name="Test",
            last_name="User"
        )
        
        # Créer une spécialité
        self.specialty = Specialty.objects.create(
            name="Cardiology",
            description="Heart specialists"
        )
        
        # Créer un médecin
        self.doctor = Doctor.objects.create(
            user=self.user,
            specialty=self.specialty,
            bio="Experienced cardiologist",
            years_of_experience=10,
            consultation_fee=150.00,
            slug="test-user"
        )
        
        self.client = APIClient()
        
    def test_get_doctors_list(self):
        url = reverse('doctor-list')
        response = self.client.get(url)
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 1)
        
    def test_get_doctor_detail(self):
        url = reverse('doctor-detail', kwargs={'slug': self.doctor.slug})
        response = self.client.get(url)
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data['bio'], "Experienced cardiologist")
```

### Déploiement

#### 1. Configuration pour le déploiement (cabinet_medical/settings.py)

```python
# Paramètres spécifiques de déploiement
DEBUG = False
ALLOWED_HOSTS = ['yourdomain.com', 'www.yourdomain.com']

# Sécurité
CSRF_COOKIE_SECURE = True
SESSION_COOKIE_SECURE = True
SECURE_SSL_REDIRECT = True
SECURE_HSTS_SECONDS = 31536000  # 1 an
SECURE_HSTS_INCLUDE_SUBDOMAINS = True
SECURE_HSTS_PRELOAD = True
```

#### 2. Configuration WSGI pour le déploiement

```python
# wsgi.py
import os
from django.core.wsgi import get_wsgi_application

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'cabinet_medical.settings')
application = get_wsgi_application()
```

#### 3. Fichier requirements.txt

```
Django==4.2.0
djangorestframework==3.14.0
django-cors-headers==4.0.0
pillow==9.5.0
python-decouple==3.7
djoser==2.2.0
djangorestframework-simplejwt==5.2.2
django-filter==23.1
```

## 11. Intégration avec le frontend Next.js

### Connexion avec le frontend

Dans votre application Next.js, vous utiliserez les API que nous avons créées. Voici un exemple de comment vous pourriez consommer l'API avec axios:

```javascript
// frontend/services/api.js
import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api/';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Intercepteur pour ajouter le token JWT aux requêtes
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `JWT ${token}`;
  }
  return config;
});

export const authAPI = {
  login: (credentials) => api.post('auth/jwt/create/', credentials),
  register: (userData) => api.post('accounts/register/', userData),
  getProfile: () => api.get('accounts/profile/'),
  updateProfile: (userData) => api.patch('accounts/profile/', userData),
};

export const doctorsAPI = {
  getAllDoctors: (params) => api.get('doctors/', { params }),
  getDoctorDetail: (slug) => api.get(`doctors/${slug}/`),
  getDoctorReviews: (doctorId) => api.get(`doctors/${doctorId}/reviews/`),
  addDoctorReview: (doctorId, reviewData) => api.post(`doctors/${doctorId}/reviews/`, reviewData),
  getSpecialties: () => api.get('doctors/specialties/'),
};

export const appointmentsAPI = {
  getDoctorSchedule: (doctorId) => api.get(`appointments/doctor/${doctorId}/schedule/`),
  getAvailableTimeSlots: (doctorId, date) => api.get(`appointments/doctor/${doctorId}/timeslots/`, { params: { date } }),
  createAppointment: (appointmentData) => api.post('appointments/create/', appointmentData),
  getPatientAppointments: () => api.get('appointments/my-appointments/'),
  getDoctorAppointments: () => api.get('appointments/doctor-appointments/'),
  getAppointmentDetail: (id) => api.get(`appointments/${id}/`),
  updateAppointmentStatus: (id, status) => api.patch(`appointments/${id}/`, { status }),
};

export const contactAPI = {
  sendContactMessage: (messageData) => api.post('contact/', messageData),
};

export default api;
```

## 12. Conclusion

Ce plan détaille la création complète d'un backend Django avec Django REST Framework pour votre application de gestion de rendez-vous médicaux. Il comprend :

1. La structure du projet et des applications
2. Les modèles de données complets
3. Les sérialiseurs pour l'API REST
4. Les vues et endpoints API
5. La configuration de l'authentification JWT
6. La gestion des médias et fichiers statiques
7. La configuration pour le déploiement

Suivez ces étapes pour implémenter un backend robuste qui s'intégrera parfaitement avec votre frontend Next.js existant.

**Remarques importantes :**
- N'oubliez pas de configurer votre base de données (PostgreSQL recommandé pour la production)
- Pensez à la sécurité des données médicales (conformité RGPD)
- Testez rigoureusement toutes les fonctionnalités avant le déploiement
- Prévoyez une documentation de l'API pour faciliter l'intégration frontend
