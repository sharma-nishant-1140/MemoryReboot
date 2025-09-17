from rest_framework import serializers
from django.contrib.auth.models import User
from django.contrib.auth import authenticate
from .models import UserProfile
from rest_framework.response import Response
from djoser.serializers import TokenCreateSerializer

class CustomTokenCreateSerializer(TokenCreateSerializer):
    username = None
    userid = serializers.CharField(required=True)

    def validate(self, attrs):
        userid = attrs.get("userid")
        password = attrs.get("password")
        
        try:
            userobj = User.objects.get(email = userid)
            username = userobj.username
        except User.DoesNotExist:
            username = userid

        attrs['userid'] = username     

        self.user = authenticate(username=username, password=password)
        if not self.user:
            raise serializers.ValidationError("Invalid Credentials")

        return attrs

class UserSerializer(serializers.ModelSerializer):
    username = serializers.CharField(source='user.username', read_only=True)
    email = serializers.EmailField(source='user.email', read_only=True)

    class Meta:
        model = UserProfile
        fields = ('user', 'username', 'email', 'dob', 'gender', 'profile', 'memory_points')

class ProfileSerializer(serializers.ModelSerializer):
    class Meta:
        model = UserProfile
        fields = ["id", "dob", "gender", "profilepic"]
        read_only_fields = ["memory_points"]