from django.contrib import admin
from .models import MenuItem, Survey, CustomerClub, Reservation


@admin.register(MenuItem)
class MenuItemAdmin(admin.ModelAdmin):
    list_display = ['name', 'category', 'price', 'is_available']
    list_filter = ['category', 'is_available']
    search_fields = ['name']


@admin.register(Survey)
class SurveyAdmin(admin.ModelAdmin):
    list_display = ['name', 'service_rating', 'food_rating', 'ambiance_rating', 'created_at']
    list_filter = ['service_rating']


@admin.register(CustomerClub)
class CustomerClubAdmin(admin.ModelAdmin):
    list_display = ['user', 'level', 'points', 'total_purchases', 'joined_at']
    list_filter = ['level']


@admin.register(Reservation)
class ReservationAdmin(admin.ModelAdmin):
    list_display = ['name', 'phone', 'date', 'time', 'guests']
    list_filter = ['date']
