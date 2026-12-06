from decimal import Decimal

from django.contrib.auth import get_user_model

from rest_framework import status
from rest_framework.test import APITestCase

from categories.models import Category
from foods.models import Food
from orders.models import Order
from .models import Payment


User = get_user_model()


class PaymentAPITests(APITestCase):

    def setUp(self):
        self.url = '/api/payments/'

        # Customer accounts
        self.customer1 = User.objects.create_user(
            username='customer1',
            email='customer1@example.com',
            password='TestPassword123!'
        )

        self.customer2 = User.objects.create_user(
            username='customer2',
            email='customer2@example.com',
            password='TestPassword123!'
        )

        # Admin account
        self.admin = User.objects.create_user(
            username='admin',
            email='admin@example.com',
            password='TestPassword123!',
            is_staff=True
        )

        # Required food data
        self.category = Category.objects.create(
            name='Test Category'
        )

        self.food = Food.objects.create(
            category=self.category,
            name='Test Food',
            price=Decimal('125.50')
        )

        # Customer 1 order
        self.order1 = Order.objects.create(
            user=self.customer1,
            customer_name='Customer One',
            customer_email='customer1@example.com',
            customer_phone='9876543210',
            delivery_address='Test Address One',
            total_amount=Decimal('125.50')
        )

        # Customer 2 order
        self.order2 = Order.objects.create(
            user=self.customer2,
            customer_name='Customer Two',
            customer_email='customer2@example.com',
            customer_phone='9876543211',
            delivery_address='Test Address Two',
            total_amount=Decimal('250.00')
        )

        self.payment1 = Payment.objects.create(
            order=self.order1,
            payment_method='COD',
            amount=self.order1.total_amount
        )

        self.payment2 = Payment.objects.create(
            order=self.order2,
            payment_method='COD',
            amount=self.order2.total_amount
        )

    # 1. Unauthenticated user cannot view payments
    def test_unauthenticated_user_cannot_view_payments(self):
        response = self.client.get(self.url)

        self.assertEqual(
            response.status_code,
            status.HTTP_401_UNAUTHORIZED
        )

    # 2. Customer can view only their own payments
    def test_customer_can_view_only_own_payments(self):
        self.client.force_authenticate(user=self.customer1)

        response = self.client.get(self.url)

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 1)
        self.assertEqual(response.data[0]['id'], self.payment1.id)

    # 3. Customer cannot view another customer's payment
    def test_customer_cannot_view_other_customer_payment(self):
        self.client.force_authenticate(user=self.customer1)

        response = self.client.get(
            f'{self.url}{self.payment2.id}/'
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_404_NOT_FOUND
        )

    # 4. Admin can view all payments
    def test_admin_can_view_all_payments(self):
        self.client.force_authenticate(user=self.admin)

        response = self.client.get(self.url)

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 2)

    # 5. Customer cannot create payment
    def test_customer_cannot_create_payment(self):
        self.client.force_authenticate(user=self.customer1)

        response = self.client.post(
            self.url,
            {
                'order': self.order1.id,
                'payment_method': 'COD',
                'amount': '1.00'
            },
            format='json'
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_403_FORBIDDEN
        )

    # 6. Admin can create payment
    def test_admin_can_create_payment(self):
        self.client.force_authenticate(user=self.admin)

        new_order = Order.objects.create(
            user=self.customer1,
            customer_name='New Customer',
            customer_email='new@example.com',
            customer_phone='9876543212',
            delivery_address='New Test Address',
            total_amount=Decimal('350.00')
        )

        response = self.client.post(
            self.url,
            {
                'order': new_order.id,
                'payment_method': 'COD',
                'amount': '1.00'
            },
            format='json'
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_201_CREATED
        )

        self.assertEqual(
            Decimal(str(response.data['amount'])),
            Decimal('350.00')
        )

        self.assertTrue(
            Payment.objects.filter(order=new_order).exists()
        )

    # 7. Admin can update payment status
    def test_admin_can_update_payment_status(self):
        self.client.force_authenticate(user=self.admin)

        response = self.client.patch(
            f'{self.url}{self.payment1.id}/',
            {'status': 'Success'},
            format='json'
        )

        self.assertEqual(response.status_code, status.HTTP_200_OK)

        self.payment1.refresh_from_db()

        self.assertEqual(self.payment1.status, 'Success')
        self.assertEqual(
            self.payment1.amount,
            Decimal('125.50')
        )

    # 8. Customer cannot update payment
    def test_customer_cannot_update_payment(self):
        self.client.force_authenticate(user=self.customer1)

        response = self.client.patch(
            f'{self.url}{self.payment1.id}/',
            {'status': 'Success'},
            format='json'
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_403_FORBIDDEN
        )

    # 9. Customer cannot delete payment
    def test_customer_cannot_delete_payment(self):
        self.client.force_authenticate(user=self.customer1)

        response = self.client.delete(
            f'{self.url}{self.payment1.id}/'
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_403_FORBIDDEN
        )

        self.assertTrue(
            Payment.objects.filter(id=self.payment1.id).exists()
        )

    # 10. Admin can delete payment
    def test_admin_can_delete_payment(self):
        self.client.force_authenticate(user=self.admin)

        response = self.client.delete(
            f'{self.url}{self.payment1.id}/'
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_204_NO_CONTENT
        )

        self.assertFalse(
            Payment.objects.filter(id=self.payment1.id).exists()
        )