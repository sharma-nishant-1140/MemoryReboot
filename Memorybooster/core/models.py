from django.db import models
from django.contrib.auth.models import User
from datetime import date

# Create your models here.
class UserProfile(models.Model):
    gender_choices = [
        ('M', 'Male'),
        ('F', 'Female'),
        ('O', 'Other'),
        ('N', 'Prefer not to say'),
    ]

    user = models.OneToOneField(User, on_delete=models.CASCADE)
    dob = models.DateField(null=True, blank=True)
    gender = models.CharField(max_length=1, choices=gender_choices)
    profile = models.ImageField(upload_to='profile_pics/', default='profile_pics/default.jpg', blank=True)
    memory_points = models.IntegerField(default=0)
    streak = models.IntegerField(default=0)
    last_completed = models.DateField(null=True, blank=True)

    def __str__(self):
        return self.user.username

class Games(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    game_name = models.CharField(max_length=30)
    score = models.IntegerField()
    played_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.user.username} - {self.game_name} - {self.score}"
    
class DailyChallenge(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    date = models.DateField(default=date.today)
    tasks = models.JSONField(default=dict)
    points_earned = models.IntegerField(default=0)
    completed = models.BooleanField(default=False)

    class Meta:
        unique_together = ('user', 'date')

    @classmethod
    def get_or_create_today(cls, user):
        challenge, created = cls.objects.get_or_create(
            user=user,
            date=date.today(),
            defaults={
                "tasks": {
                    "match_up": False,
                    "picture_recall": False,
                    "odd_one_out": False
                }
            }
        )
        return challenge

    def complete_task(self, task_name):
        if task_name in self.tasks and not self.tasks[task_name]:
            self.tasks[task_name] = True
            self.points_earned += 5
            self.save()

            if all(self.tasks.values()):
                self.completed = True
                self.save()

                profile, _ = UserProfile.objects.get_or_create(user=self.user)
                profile.memory_points += self.points_earned
                profile.last_completed = date.today()
                profile.save()