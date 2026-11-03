from rest_framework import serializers
from .models import Category, Product

class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = ['id', 'name', 'slug']

class ProductSerializer(serializers.ModelSerializer):
    category_name = serializers.CharField(source='category.name', read_only=True)
    image_url = serializers.SerializerMethodField()
    name = serializers.CharField(source='title')

    class Meta:
        model = Product
        fields = [
            'id', 
            'name', 
            'title', 
            'slug', 
            'description', 
            'price', 
            'stock', 
            'category_name', 
            'image_url'
        ]

    def get_image_url(self, obj):
        if obj.image:
            return obj.image.url
        return None