from django.urls import path
from .views import dashboard, profile, get_username, get_daily_challenge, complete_daily_challenge, request_password_reset, confirm_password_reset, register_user, activate_account
from django.contrib.auth import views as auth_views

urlpatterns = [
    path('u/<str:username>/', dashboard),
    path('profile/', profile),
    path('get-username/', get_username),
    path("register/", register_user, name="register_user"),
    path("activate/<uidb64>/<token>/", activate_account, name="activate_account"),
    path("password-reset/", request_password_reset, name="request_password_reset"),
    path("password-reset-confirm/<uidb64>/<token>/", confirm_password_reset, name="confirm_password_reset"),
    path("daily-challenge/", get_daily_challenge),
    path("daily-challenge/complete/", complete_daily_challenge),
]