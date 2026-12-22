from django.shortcuts import render,get_object_or_404
from . import models


def main(request):
    return render(request,'main.html')

def pasta(request):
    pasta=models.Meal.objects.filter(category__name='Pasta')
    return render(request,'pasta.html',{
        'pasta':pasta
    })

def pizza(request):
    pizza=models.Meal.objects.filter(category__name='Pizza')
    return render(request,'pizza.html',{
        'pizza':pizza
    })

def meal_details(request,mid):
    meal=get_object_or_404(models.Meal,pk=mid)
    return render(request,'meal_details.html',{
        'meal':meal
    })


def cart(request):
    return render(request, 'cart.html')