from django.contrib.auth.models import User
from django.db import transaction
from django.shortcuts import get_object_or_404
from rest_framework import generics, permissions, status, viewsets
from rest_framework.response import Response

from .models import Cart, CartItem, Category, Order, OrderItem, Product
from .serializers import (
	CartItemSerializer,
	CartSerializer,
	CategorySerializer,
	OrderSerializer,
	ProductSerializer,
	RegisterSerializer,
)


class RegisterView(generics.CreateAPIView):
	queryset = User.objects.none()
	serializer_class = RegisterSerializer
	permission_classes = [permissions.AllowAny]


class CategoryViewSet(viewsets.ReadOnlyModelViewSet):
	queryset = Category.objects.all()
	serializer_class = CategorySerializer
	permission_classes = [permissions.AllowAny]


class ProductViewSet(viewsets.ReadOnlyModelViewSet):
	serializer_class = ProductSerializer
	permission_classes = [permissions.AllowAny]

	def get_queryset(self):
		queryset = Product.objects.filter(is_active=True).select_related('category')
		category_slug = self.request.query_params.get('category')
		if category_slug:
			queryset = queryset.filter(category__slug=category_slug)
		return queryset


class CartView(generics.RetrieveAPIView):
	serializer_class = CartSerializer
	permission_classes = [permissions.IsAuthenticated]

	def get_object(self):
		cart, _ = Cart.objects.get_or_create(user=self.request.user)
		return cart


class CartItemViewSet(viewsets.ModelViewSet):
	serializer_class = CartItemSerializer
	permission_classes = [permissions.IsAuthenticated]

	def get_queryset(self):
		cart, _ = Cart.objects.get_or_create(user=self.request.user)
		return CartItem.objects.filter(cart=cart).select_related('product', 'product__category')

	def create(self, request, *args, **kwargs):
		cart, _ = Cart.objects.get_or_create(user=request.user)
		serializer = self.get_serializer(data=request.data)
		serializer.is_valid(raise_exception=True)
		product = serializer.validated_data['product']
		quantity = serializer.validated_data.get('quantity', 1)
		item, created = CartItem.objects.get_or_create(cart=cart, product=product)
		if not created:
			item.quantity += quantity
		else:
			item.quantity = quantity
		item.save()
		output = self.get_serializer(item)
		return Response(output.data, status=status.HTTP_201_CREATED)


class OrderViewSet(viewsets.ModelViewSet):
	serializer_class = OrderSerializer
	permission_classes = [permissions.IsAuthenticated]
	http_method_names = ['get', 'post', 'head', 'options']

	def get_queryset(self):
		return Order.objects.filter(user=self.request.user).prefetch_related('items')

	def create(self, request, *args, **kwargs):
		cart = get_object_or_404(Cart, user=request.user)
		items = cart.items.select_related('product')
		if not items.exists():
			return Response({'detail': 'Cart is empty.'}, status=status.HTTP_400_BAD_REQUEST)

		with transaction.atomic():
			order = Order.objects.create(user=request.user, status='pending', total=0)
			total = 0
			for item in items:
				OrderItem.objects.create(
					order=order,
					product=item.product,
					name=item.product.name,
					price=item.product.price,
					quantity=item.quantity,
				)
				total += float(item.product.price) * item.quantity
			order.total = total
			order.save()
			items.delete()

		serializer = self.get_serializer(order)
		return Response(serializer.data, status=status.HTTP_201_CREATED)
