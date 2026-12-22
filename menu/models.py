from django.db import models

class Category(models.Model):
    name=models.CharField(max_length=100)

    def __str__(self):
        return self.name

class Option(models.Model):
    name=models.CharField(max_length=100)
    is_default=models.BooleanField(default=True)

    def __str__(self):
        return self.name

class Meal(models.Model):
    name=models.CharField(max_length=100)
    image=models.ImageField(upload_to='meals/')
    price=models.DecimalField(max_digits=8,decimal_places=2)
    category=models.ForeignKey(Category,on_delete=models.PROTECT,related_name='meals')
    is_available=models.BooleanField(default=True)
    option=models.ManyToManyField(Option,blank=True,related_name='meal')

    def __str__(self):
        return self.name





