from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.decorators import api_view, authentication_classes, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.authentication import TokenAuthentication
from django.http import HttpResponse, JsonResponse
from .models import UserProfile, DailyChallenge
from django.contrib.auth.models import User
from django.contrib.auth.decorators import login_required
from django.contrib.auth.tokens import default_token_generator
from django.utils.http import urlsafe_base64_decode, urlsafe_base64_encode
from django.utils.encoding import force_bytes, force_str
from django.core.mail import send_mail
from rest_framework import status
from datetime import date

# Create your views here.
def main(request):
    return HttpResponse("Inside games")

@api_view(["POST"])
def register_user(request):
    username = request.data.get("username")
    email = request.data.get("email")
    password = request.data.get("password")

    if User.objects.filter(email=email).exists():
        return Response({"error": "Email already registered"}, status=status.HTTP_400_BAD_REQUEST)

    user = User.objects.create_user(username=username, email=email, password=password, is_active=False)

    uid = urlsafe_base64_encode(force_bytes(user.pk))
    token = default_token_generator.make_token(user)
    activation_link = f"http://localhost:5173/activate/{uid}/{token}/"

    send_mail(
        "Activate your account",
        f"Hi {username}, click here to verify your email: {activation_link}",
        "no-reply@yourapp.com",
        [email],
    )

    return Response({"message": "Check your email to activate account"}, status=status.HTTP_201_CREATED)

@api_view(["GET"])
def activate_account(request, uidb64, token):
    try:
        uid = force_str(urlsafe_base64_decode(uidb64))
        user = User.objects.get(pk=uid)

        if not default_token_generator.check_token(user, token):
            return Response({"error": "Invalid or expired token"}, status=status.HTTP_400_BAD_REQUEST)

        user.is_active = True
        user.save()

        return Response({"message": "Account activated! You can now login."}, status=status.HTTP_200_OK)

    except (User.DoesNotExist, ValueError, TypeError):
        return Response({"error": "Activation failed"}, status=status.HTTP_400_BAD_REQUEST)


@api_view(["POST"])
def get_username(request):
    userid = request.data.get("userid")
    try:
        userobj = User.objects.get(email=userid)
        username = userobj.username
    except User.DoesNotExist:
        username = userid

    return Response({"username": username})

@api_view(['GET'])
@authentication_classes([TokenAuthentication])
@permission_classes([IsAuthenticated])
def dashboard(request, username):
    try:
        user = User.objects.get(username=username)
    except User.DoesNotExist:
        return JsonResponse({"error": "User not found"}, status=404)
    
    profile, _ = UserProfile.objects.get_or_create(user=user)
    
    data = {
        "username": user.username,
        "profilepic": profile.profile.url if profile else "/media/profile_pics/default.jpg",
        "memory_points": getattr(profile, "memory_points", 0)
    }
    return JsonResponse(data)

@api_view(['POST'])
@authentication_classes([TokenAuthentication])
@permission_classes([IsAuthenticated])
def profile(request):
    if request.method == "POST":
        dob = request.POST.get("dob") or None
        gender = request.POST.get("gender")
        profilepic = request.FILES.get("profile") or None

        user_profile, created = UserProfile.objects.update_or_create(
            user = request.user,
            defaults={
                "dob": dob,
                "gender": gender,
                "profile": profilepic if profilepic else "/profile_pics/default.jpg"
            }   
        )
        return JsonResponse({"message": "Profile created!" if created else "Profile Updated!", "id": user_profile.id, "username": request.user.username})
    
    return JsonResponse({"error": "Only POST request allowed"}, status=400)

@api_view(["POST"])
def request_password_reset(request):
    email = request.data.get("email")
    try:
        user = User.objects.get(email=email)
        uid = urlsafe_base64_encode(force_bytes(user.pk))
        token = default_token_generator.make_token(user)

        reset_link = f"http://localhost:5173/reset-password/{uid}/{token}/"  

        send_mail(
            subject="Password Reset Request",
            message=f"Click the link to reset your password: {reset_link}",
            from_email="no-reply@yourapp.com",
            recipient_list=[email],
        )

        return Response({"message": "Password reset link sent to email."}, status=status.HTTP_200_OK)

    except User.DoesNotExist:
        return Response({"error": "No user found with this email."}, status=status.HTTP_404_NOT_FOUND)


@api_view(["POST"])
def confirm_password_reset(request, uidb64, token):
    try:
        uid = force_str(urlsafe_base64_decode(uidb64))
        user = User.objects.get(pk=uid)
        if not default_token_generator.check_token(user, token):
            return Response({"error": "Invalid or expired token."}, status=status.HTTP_400_BAD_REQUEST)

        new_password = request.data.get("password")
        user.set_password(new_password)
        user.save()
        return Response({"message": "Password reset successful!"}, status=status.HTTP_200_OK)

    except (User.DoesNotExist, ValueError, TypeError):
        return Response({"error": "Invalid request."}, status=status.HTTP_400_BAD_REQUEST)

@api_view(["GET"])
@permission_classes([IsAuthenticated])
def get_daily_challenge(request):
    challenge = DailyChallenge.get_or_create_today(request.user)
    return Response({
        "date": str(challenge.date),
        "tasks": challenge.tasks,
        "points_earned": challenge.points_earned
    })

@api_view(["POST"])
@permission_classes([IsAuthenticated])
def complete_daily_challenge(request):
    challenge = DailyChallenge.get_or_create_today(request.user)
    task_name = request.data.get("task")
    challenge.complete_task(task_name)

    all_completed = all(challenge.tasks.values())
    if all_completed and not challenge.completed:
        challenge.completed = True
        challenge.save()

        profile = UserProfile.objects.get(user=request.user)
        profile.memory_points += challenge.points_earned
        profile.save()

    return Response({
        "message": f"{task_name} completed!",
        "tasks": challenge.tasks,
        "points_earned": challenge.points_earned,
        "all_completed": all_completed
    })