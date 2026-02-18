import os
from django.db import models
from django.utils.text import slugify
from django.core.validators import FileExtensionValidator, MinValueValidator
from apps.categories.models import Subcategory

def product_image_path(instance, filename, size):
    ext = filename.split('.')[-1]
    filename = f"{instance.slug}_{size}.{ext}"
    return os.path.join('products', instance.subcategory.category.slug, 
                       instance.subcategory.slug, filename)

def product_image_original_path(instance, filename):
    return product_image_path(instance, filename, 'original')

def product_image_small_path(instance, filename):
    return product_image_path(instance, filename, 'small')

def product_image_medium_path(instance, filename):
    return product_image_path(instance, filename, 'medium')

def product_image_large_path(instance, filename):
    return product_image_path(instance, filename, 'large')

class Product(models.Model):
    subcategory = models.ForeignKey(
        Subcategory,
        on_delete=models.CASCADE,
        related_name='products',
        verbose_name='Подкатегория'
    )
    name = models.CharField('Название', max_length=255)
    slug = models.SlugField('Slug', unique=True, max_length=255)
    price = models.DecimalField(
        'Цена',
        max_digits=10,
        decimal_places=2,
        validators=[MinValueValidator(0)]
    )
    
    image_original = models.ImageField(
        'Оригинальное изображение',
        upload_to=product_image_original_path,
        validators=[FileExtensionValidator(['jpg', 'jpeg', 'png'])]
    )
    image_small = models.ImageField(
        'Маленькое изображение',
        upload_to=product_image_small_path,
        validators=[FileExtensionValidator(['jpg', 'jpeg', 'png'])]
    )
    image_medium = models.ImageField(
        'Среднее изображение',
        upload_to=product_image_medium_path,
        validators=[FileExtensionValidator(['jpg', 'jpeg', 'png'])]
    )
    image_large = models.ImageField(
        'Большое изображение',
        upload_to=product_image_large_path,
        validators=[FileExtensionValidator(['jpg', 'jpeg', 'png'])]
    )
    
    created_at = models.DateTimeField('Дата создания', auto_now_add=True)
    updated_at = models.DateTimeField('Дата обновления', auto_now=True)

    class Meta:
        verbose_name = 'Продукт'
        verbose_name_plural = 'Продукты'
        ordering = ['name']

    def __str__(self):
        return self.name

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.name)
        super().save(*args, **kwargs)

    @property
    def category(self):
        return self.subcategory.category

    def get_images(self):
        return {
            'small': self.image_small.url if self.image_small else None,
            'medium': self.image_medium.url if self.image_medium else None,
            'large': self.image_large.url if self.image_large else None,
        }
