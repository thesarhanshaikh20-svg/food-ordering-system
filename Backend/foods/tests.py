
from django.contrib.auth.models import User
from django.urls import reverse

from rest_framework import status
from rest_framework.test import APITestCase

from categories.models import Category
from .models import Food


class FoodAPITests(APITestCase):

    def setUp(self):
        self.customer = User.objects.create_user(
            username='customer',
            email='customer@test.com',
            password='TestPass123!'
        )

        self.admin = User.objects.create_user(
            username='admin',
            email='admin@test.com',
            password='TestPass123!',
            is_staff=True
        )

        self.category = Category.objects.create(
            name='Pizza'
        )

        self.food = Food.objects.create(
            category=self.category,
            name='Margherita Pizza',
            description='Classic cheese pizza',
            price='250.00',
            is_available=True
        )

        self.food_url = reverse('food-list')

    def authenticate(self, user):
        self.client.force_authenticate(user=user)

    def test_anyone_can_view_food_list(self):
        response = self.client.get(self.food_url)

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 1)

    def test_anyone_can_view_food_details(self):
        url = reverse(
            'food-detail',
            kwargs={'pk': self.food.id}
        )

        response = self.client.get(url)

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data['name'], 'Margherita Pizza')

    def test_customer_cannot_create_food(self):
        self.authenticate(self.customer)

        response = self.client.post(
            self.food_url,
            {
                'category': self.category.id,
                'name': 'Burger',
                'description': 'Test burger',
                'price': '150.00',
                'is_available': True
            },
            format='json'
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_403_FORBIDDEN
        )

    def test_customer_cannot_update_food(self):
        self.authenticate(self.customer)

        url = reverse(
            'food-detail',
            kwargs={'pk': self.food.id}
        )

        response = self.client.patch(
            url,
            {'price': '300.00'},
            format='json'
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_403_FORBIDDEN
        )

    def test_customer_cannot_delete_food(self):
        self.authenticate(self.customer)

        url = reverse(
            'food-detail',
            kwargs={'pk': self.food.id}
        )

        response = self.client.delete(url)

        self.assertEqual(
            response.status_code,
            status.HTTP_403_FORBIDDEN
        )

    def test_admin_can_create_food(self):
        self.authenticate(self.admin)

        response = self.client.post(
            self.food_url,
            {
                'category': self.category.id,
                'name': 'Cheese Burger',
                'description': 'Fresh cheese burger',
                'price': '180.00',
                'is_available': True
            },
            format='json'
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_201_CREATED
        )

        self.assertTrue(
            Food.objects.filter(name='Cheese Burger').exists()
        )

    def test_admin_can_update_food(self):
        self.authenticate(self.admin)

        url = reverse(
            'food-detail',
            kwargs={'pk': self.food.id}
        )

        response = self.client.patch(
            url,
            {'price': '300.00'},
            format='json'
        )

        self.assertEqual(response.status_code, status.HTTP_200_OK)

        self.food.refresh_from_db()

        self.assertEqual(str(self.food.price), '300.00')

    def test_admin_can_delete_food(self):
        self.authenticate(self.admin)

        url = reverse(
            'food-detail',
            kwargs={'pk': self.food.id}
        )

        response = self.client.delete(url)

        self.assertEqual(
            response.status_code,
            status.HTTP_204_NO_CONTENT
        )

        self.assertFalse(
            Food.objects.filter(id=self.food.id).exists()
        )

    def test_admin_can_mark_food_unavailable(self):
        self.authenticate(self.admin)

        url = reverse(
            'food-detail',
            kwargs={'pk': self.food.id}
        )

        response = self.client.patch(
            url,
            {'is_available': False},
            format='json'
        )

        self.assertEqual(response.status_code, status.HTTP_200_OK)

        self.food.refresh_from_db()

        self.assertFalse(self.food.is_available)

    def test_food_with_invalid_category_is_rejected(self):
        self.authenticate(self.admin)

        response = self.client.post(
            self.food_url,
            {
                'category': 99999,
                'name': 'Invalid Food',
                'price': '100.00',
                'is_available': True
            },
            format='json'
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_400_BAD_REQUEST
        )

    def test_unauthenticated_user_cannot_create_food(self):
        response = self.client.post(
            self.food_url,
            {
                'category': self.category.id,
                'name': 'Burger',
                'price': '150.00'
            },
            format='json'
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_401_UNAUTHORIZED
        )
