from django.contrib.auth.models import User
from django.contrib.auth.password_validation import validate_password
from django.db import transaction
from rest_framework import serializers

from .models import Category, Order, OrderItem, Product


class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = ['id', 'name']


class ProductSerializer(serializers.ModelSerializer):
    category = serializers.CharField(source='category.name', read_only=True)
    image = serializers.SerializerMethodField()

    class Meta:
        model = Product
        fields = ['id', 'name', 'description', 'price', 'stock', 'image', 'category']

    def get_image(self, obj):
        return obj.image.url if obj.image else None


class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, validators=[validate_password])

    class Meta:
        model = User
        fields = ['username', 'email', 'password']
        extra_kwargs = {'email': {'required': True, 'allow_blank': False}}

    def create(self, validated_data):
        return User.objects.create_user(**validated_data)


class OrderItemSerializer(serializers.ModelSerializer):
    name = serializers.CharField(source='product.name', read_only=True)

    class Meta:
        model = OrderItem
        fields = ['name', 'quantity', 'price']


class CartLineSerializer(serializers.Serializer):
    product = serializers.IntegerField()
    quantity = serializers.IntegerField(min_value=1)


class OrderSerializer(serializers.ModelSerializer):
    items = OrderItemSerializer(many=True, read_only=True)
    cart = CartLineSerializer(many=True, write_only=True, allow_empty=False)

    class Meta:
        model = Order
        fields = ['id', 'phone', 'address', 'total', 'status', 'created_at', 'items', 'cart']
        read_only_fields = ['total', 'status', 'created_at']

    @transaction.atomic
    def create(self, validated_data):
        cart = validated_data.pop('cart')
        order = Order.objects.create(**validated_data)
        total = 0

        for line in cart:
            # lock the row so two people cannot buy the last item together
            product = Product.objects.select_for_update().filter(pk=line['product']).first()
            if product is None:
                raise serializers.ValidationError({'detail': 'A product in your cart no longer exists.'})
            if line['quantity'] > product.stock:
                raise serializers.ValidationError(
                    {'detail': f'Only {product.stock} of {product.name} left in stock.'}
                )

            product.stock -= line['quantity']
            product.save()
            OrderItem.objects.create(
                order=order, product=product, quantity=line['quantity'], price=product.price
            )
            total += product.price * line['quantity']

        order.total = total
        order.save()
        return order
