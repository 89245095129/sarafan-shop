from django.db import models
from django.utils.text import slugify
from django.core.validators import FileExtensionValidator

class Category(models.Model):
    name = models.CharField('Название', max_length=255)
    slug = models.SlugField('Slug', unique=True, max_length=255)
    image = models.ImageField(
        'Изображение',
        upload_to='categories/',
        validators=[FileExtensionValidator(['jpg', 'jpeg', 'png', 'svg'])]
    )
    created_at = models.DateTimeField('Дата создания', auto_now_add=True)
    updated_at = models.DateTimeField('Дата обновления', auto_now=True)

    class Meta:
        verbose_name = 'Категория'
        verbose_name_plural = 'Категории'
        ordering = ['name']

    def __str__(self):
        return self.name

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.name)
        super().save(*args, **kwargs)

class Subcategory(models.Model):
    category = models.ForeignKey(
        Category, 
        on_delete=models.CASCADE,
        related_name='subcategories',
        verbose_name='Категория'
    )
    name = models.CharField('Название', max_length=255)
    slug = models.SlugField('Slug', unique=True, max_length=255)
    image = models.ImageField(
        'Изображение',
        upload_to='subcategories/',
        validators=[FileExtensionValidator(['jpg', 'jpeg', 'png', 'svg'])]
    )
    created_at = models.DateTimeField('Дата создания', auto_now_add=True)
    updated_at = models.DateTimeField('Дата обновления', auto_now=True)

    class Meta:
        verbose_name = 'Подкатегория'
        verbose_name_plural = 'Подкатегории'
        ordering = ['name']

    def __str__(self):
        return f"{self.category.name} - {self.name}"

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.name)
        super().save(*args, **kwargs)
