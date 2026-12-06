
from decimal import Decimal

from django.contrib.auth.models import User
from django.urls import reverse

from rest_framework import status
from rest_framework.test import APITestCase

from categories.models import Category
from foods.models import Food
from .models import Order, OrderItem


class OrderAPITests(APITestCase):

    def setUp(self):
        # Customer accounts
        self.customer1 = User.objects.create_user(
            username='customer1',
            email='customer1@test.com',
            password='TestPass123!'
        )

        self.customer2 = User.objects.create_user(
            username='customer2',
            email='customer2@test.com',
            password='TestPass123!'
        )

        # Admin account
        self.admin = User.objects.create_user(
            username='admin',
            email='admin@test.com',
            password='TestPass123!',
            is_staff=True
        )

        # Category and food
        self.category = Category.objects.create(
            name='Test Category'
        )

        self.food = Food.objects.create(
            category=self.category,
            name='Test Pizza',
            description='Test food item',
            price=Decimal('200.00'),
            is_available=True
        )

        # Second food for testing unavailable items
        self.unavailable_food = Food.objects.create(
            category=self.category,
            name='Unavailable Pizza',
            description='Unavailable item',
            price=Decimal('150.00'),
            is_available=False
        )

        self.order = Order.objects.create(
            user=self.customer1,
            customer_name='Customer One',
            customer_email='customer1@test.com',
            customer_phone='9876543210',
            delivery_address='Test Address',
            total_amount=Decimal('400.00')
        )

        OrderItem.objects.create(
            order=self.order,
            food=self.food,
            food_name=self.food.name,
            quantity=2,
            unit_price=self.food.price,
            subtotal=Decimal('400.00')
        )

        self.orders_url = reverse('order-list')

    def authenticate(self, user):
        self.client.force_authenticate(user=user)

    def test_customer_can_see_own_orders(self):
        self.authenticate(self.customer1)

        response = self.client.get(self.orders_url)

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 1)
        self.assertEqual(response.data[0]['id'], self.order.id)

    def test_customer_cannot_see_other_customers_orders(self):
        self.authenticate(self.customer2)

        response = self.client.get(self.orders_url)

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 0)

    def test_admin_can_see_all_active_orders(self):
        self.authenticate(self.admin)

        response = self.client.get(self.orders_url)

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 1)

    def test_customer_can_create_order(self):
        self.authenticate(self.customer1)

        payload = {
            'customer_name': 'Customer One',
            'customer_email': 'customer1@test.com',
            'customer_phone': '9876543210',
            'delivery_address': 'Test Delivery Address',
            'items': [
                {
                    'food_id': self.food.id,
                    'quantity': 2
                }
            ]
        }

        response = self.client.post(
            self.orders_url,
            payload,
            format='json'
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_201_CREATED
        )

        order = Order.objects.latest('id')

        self.assertEqual(order.user, self.customer1)
        self.assertEqual(order.total_amount, Decimal('400.00'))
        self.assertEqual(order.items.count(), 1)

    def test_order_total_is_calculated_correctly(self):
        self.authenticate(self.customer1)

        payload = {
            'customer_name': 'Customer One',
            'customer_email': 'customer1@test.com',
            'customer_phone': '9876543210',
            'delivery_address': 'Test Address',
            'items': [
                {
                    'food_id': self.food.id,
                    'quantity': 3
                }
            ]
        }

        response = self.client.post(
            self.orders_url,
            payload,
            format='json'
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_201_CREATED
        )

        order = Order.objects.latest('id')

        self.assertEqual(order.total_amount, Decimal('600.00'))

    def test_unavailable_food_cannot_be_ordered(self):
        self.authenticate(self.customer1)

        payload = {
            'customer_name': 'Customer One',
            'customer_email': 'customer1@test.com',
            'customer_phone': '9876543210',
            'delivery_address': 'Test Address',
            'items': [
                {
                    'food_id': self.unavailable_food.id,
                    'quantity': 1
                }
            ]
        }

        initial_count = Order.objects.count()

        response = self.client.post(
            self.orders_url,
            payload,
            format='json'
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_400_BAD_REQUEST
        )

        self.assertEqual(Order.objects.count(), initial_count)

    def test_customer_cannot_archive_order(self):
        self.authenticate(self.customer1)

        url = reverse(
            'order-archive',
            kwargs={'pk': self.order.id}
        )

        response = self.client.post(url)

        self.assertEqual(
            response.status_code,
            status.HTTP_403_FORBIDDEN
        )

    def test_admin_can_archive_order(self):
        self.authenticate(self.admin)

        url = reverse(
            'order-archive',
            kwargs={'pk': self.order.id}
        )

        response = self.client.post(url)

        self.assertEqual(response.status_code, status.HTTP_200_OK)

        self.order.refresh_from_db()

        self.assertTrue(self.order.is_archived)
        self.assertIsNotNone(self.order.archived_at)

    def test_archived_order_is_hidden_from_active_list(self):
        self.order.is_archived = True
        self.order.save()

        self.authenticate(self.admin)

        response = self.client.get(self.orders_url)

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 0)

    def test_admin_can_restore_archived_order(self):
        self.order.is_archived = True
        self.order.save()

        self.authenticate(self.admin)

        url = reverse(
            'order-restore',
            kwargs={'pk': self.order.id}
        )

        response = self.client.post(url)

        self.assertEqual(response.status_code, status.HTTP_200_OK)

        self.order.refresh_from_db()

        self.assertFalse(self.order.is_archived)
        self.assertIsNone(self.order.archived_at)

    def test_delete_archives_instead_of_permanently_deleting(self):
        self.authenticate(self.admin)

        url = reverse(
            'order-detail',
            kwargs={'pk': self.order.id}
        )

        response = self.client.delete(url)

        self.assertEqual(response.status_code, status.HTTP_200_OK)

        self.assertTrue(
            Order.objects.filter(id=self.order.id).exists()
        )

        self.order.refresh_from_db()

        self.assertTrue(self.order.is_archived)

    def test_customer_cannot_update_order_status(self):
        self.authenticate(self.customer1)

        url = reverse(
            'order-detail',
            kwargs={'pk': self.order.id}
        )

        response = self.client.patch(
            url,
            {'status': 'Delivered'},
            format='json'
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_403_FORBIDDEN
        )

    def test_admin_can_update_order_status(self):
        self.authenticate(self.admin)

        url = reverse(
            'order-detail',
            kwargs={'pk': self.order.id}
        )

        response = self.client.patch(
            url,
            {'status': 'Delivered'},
            format='json'
        )

        self.assertEqual(response.status_code, status.HTTP_200_OK)

        self.order.refresh_from_db()

        self.assertEqual(self.order.status, 'Delivered')

    def test_cancelled_order_status_is_saved(self):
        self.authenticate(self.admin)

        url = reverse(
            'order-detail',
            kwargs={'pk': self.order.id}
        )

        response = self.client.patch(
            url,
            {'status': 'Cancelled'},
            format='json'
        )

        self.assertEqual(response.status_code, status.HTTP_200_OK)

        self.order.refresh_from_db()

        self.assertEqual(self.order.status, 'Cancelled')
