from django.contrib.auth.models import User
from rest_framework.test import APITestCase

from .models import Category, Order, Product


class OrderTests(APITestCase):
    def setUp(self):
        self.user = User.objects.create_user('mary', password='testpass123')
        category = Category.objects.create(name='Bags')
        self.bag = Product.objects.create(category=category, name='Bag', price=500, stock=3)

    def order(self, quantity):
        return self.client.post('/api/orders/', {
            'phone': '0712345678',
            'address': 'Hostel B',
            'cart': [{'product': self.bag.id, 'quantity': quantity}],
        }, format='json')

    def test_login_required(self):
        self.assertEqual(self.order(1).status_code, 401)

    def test_order_reduces_stock(self):
        self.client.force_authenticate(self.user)
        response = self.order(2)
        self.assertEqual(response.status_code, 201)
        self.assertEqual(response.data['total'], '1000.00')
        self.bag.refresh_from_db()
        self.assertEqual(self.bag.stock, 1)

    def test_cannot_order_more_than_stock(self):
        self.client.force_authenticate(self.user)
        self.assertEqual(self.order(5).status_code, 400)
        self.assertEqual(Order.objects.count(), 0)

    def test_register_and_login(self):
        data = {'username': 'john', 'email': 'john@example.com', 'password': 'kisumu2026'}
        self.assertEqual(self.client.post('/api/register/', data).status_code, 201)
        self.assertEqual(self.client.post('/api/login/', data).status_code, 200)
