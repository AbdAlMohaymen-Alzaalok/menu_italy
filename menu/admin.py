from django.contrib import admin
from . import models

@admin.register(models.Category)
class AdminCategory(admin.ModelAdmin):
    list_per_page = 6
    list_display = ('name',)

@admin.register(models.Option)
class AdminOption(admin.ModelAdmin):
    list_per_page = 6
    list_display = ('name','is_default')

@admin.register(models.Meal)
class AdminMeal(admin.ModelAdmin):
    list_per_page = 6
    list_display = ('name','category','is_available')
    filter_horizontal = ('option',)