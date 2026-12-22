from django.urls import path
from . import views

urlpatterns = [
path('',views.main,name='home'),
path('pasta/',views.pasta,name='pasta'),
path('pizza/',views.pizza,name='pizza'),
path('meal/<int:mid>/',views.meal_details,name='meal'),
path('cart/', views.cart, name='cart'),
]