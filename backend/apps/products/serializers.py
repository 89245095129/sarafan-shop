from rest_framework import serializers
from .models import Product

class ProductSerializer(serializers.ModelSerializer):
    category = serializers.CharField(source='subcategory.category.name', read_only=True)
    category_id = serializers.IntegerField(source='subcategory.category.id', read_only=True)
    subcategory = serializers.CharField(source='subcategory.name', read_only=True)
    subcategory_id = serializers.IntegerField(source='subcategory.id', read_only=True)
    images = serializers.SerializerMethodField()

    class Meta:
        model = Product
        fields = [
            'id', 'name', 'slug', 'category', 'category_id',
            'subcategory', 'subcategory_id', 'price', 'images',
            'created_at'
        ]

    def get_images(self, obj):
        return obj.get_images()
