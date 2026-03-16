from django.conf import settings
from django.db import models


class Category(models.Model):
	name = models.CharField(max_length=120)
	slug = models.SlugField(unique=True)
	description = models.TextField(blank=True)
	image_url = models.URLField(blank=True)

	class Meta:
		ordering = ['name']

	def __str__(self) -> str:
		return self.name


class Product(models.Model):
	category = models.ForeignKey(Category, related_name='products', on_delete=models.CASCADE)
	name = models.CharField(max_length=160)
	slug = models.SlugField(unique=True)
	description = models.TextField(blank=True)
	price = models.DecimalField(max_digits=10, decimal_places=2)
	image_url = models.URLField(blank=True)
	is_active = models.BooleanField(default=True)
	inventory = models.PositiveIntegerField(default=0)
	created_at = models.DateTimeField(auto_now_add=True)
	updated_at = models.DateTimeField(auto_now=True)

	class Meta:
		ordering = ['-created_at']

	def __str__(self) -> str:
		return self.name


class Cart(models.Model):
	user = models.OneToOneField(settings.AUTH_USER_MODEL, related_name='cart', on_delete=models.CASCADE)
	updated_at = models.DateTimeField(auto_now=True)

	def __str__(self) -> str:
		return f"Cart for {self.user}"

	@property
	def total(self) -> float:
		return sum(item.subtotal for item in self.items.all())


class CartItem(models.Model):
	cart = models.ForeignKey(Cart, related_name='items', on_delete=models.CASCADE)
	product = models.ForeignKey(Product, related_name='cart_items', on_delete=models.CASCADE)
	quantity = models.PositiveIntegerField(default=1)

	class Meta:
		unique_together = ('cart', 'product')

	@property
	def subtotal(self) -> float:
		return float(self.product.price) * self.quantity

	def __str__(self) -> str:
		return f"{self.product} x {self.quantity}"


class Order(models.Model):
	STATUS_CHOICES = [
		('pending', 'Pending'),
		('paid', 'Paid'),
		('shipped', 'Shipped'),
		('delivered', 'Delivered'),
	]

	user = models.ForeignKey(settings.AUTH_USER_MODEL, related_name='orders', on_delete=models.CASCADE)
	status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='pending')
	total = models.DecimalField(max_digits=10, decimal_places=2, default=0)
	created_at = models.DateTimeField(auto_now_add=True)

	class Meta:
		ordering = ['-created_at']

	def __str__(self) -> str:
		return f"Order {self.id}"


class OrderItem(models.Model):
	order = models.ForeignKey(Order, related_name='items', on_delete=models.CASCADE)
	product = models.ForeignKey(Product, related_name='order_items', on_delete=models.SET_NULL, null=True)
	name = models.CharField(max_length=160)
	price = models.DecimalField(max_digits=10, decimal_places=2)
	quantity = models.PositiveIntegerField(default=1)

	@property
	def subtotal(self) -> float:
		return float(self.price) * self.quantity

	def __str__(self) -> str:
		return f"{self.name} x {self.quantity}"
