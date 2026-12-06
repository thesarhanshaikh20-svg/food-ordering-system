
from django.contrib.auth.models import User
from django.urls import reverse

from rest_framework import status
from rest_framework.test import APITestCase

from .models import Category
from foods.models import Food


class CategoryAPITests(APITestCase):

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
            name='Pizza',
            description='Pizza category'
        )

        self.category_url = reverse('category-list')

        self.food = Food.objects.create(
            category=self.category,
            name='Test Pizza',
            description='Test food',
            price='200.00'
        )

    def authenticate(self, user):
        self.client.force_authenticate(user=user)

    def test_anyone_can_view_categories(self):
        response = self.client.get(self.category_url)

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 1)

    def test_anyone_can_view_single_category(self):
        url = reverse(
            'category-detail',
            kwargs={'pk': self.category.id}
        )

        response = self.client.get(url)

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data['name'], 'Pizza')

    def test_customer_cannot_create_category(self):
        self.authenticate(self.customer)

        response = self.client.post(
            self.category_url,
            {'name': 'Burger'},
            format='json'
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_403_FORBIDDEN
        )

    def test_customer_cannot_update_category(self):
        self.authenticate(self.customer)

        url = reverse(
            'category-detail',
            kwargs={'pk': self.category.id}
        )

        response = self.client.patch(
            url,
            {'name': 'Updated Pizza'},
            format='json'
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_403_FORBIDDEN
        )

    def test_customer_cannot_delete_category(self):
        self.authenticate(self.customer)

        url = reverse(
            'category-detail',
            kwargs={'pk': self.category.id}
        )

        response = self.client.delete(url)

        self.assertEqual(
            response.status_code,
            status.HTTP_403_FORBIDDEN
        )

    def test_admin_can_create_category(self):
        self.authenticate(self.admin)

        response = self.client.post(
            self.category_url,
            {
                'name': 'Burger',
                'description': 'Burger category'
            },
            format='json'
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_201_CREATED
        )

        self.assertTrue(
            Category.objects.filter(name='Burger').exists()
        )

    def test_admin_can_update_category(self):
        self.authenticate(self.admin)

        url = reverse(
            'category-detail',
            kwargs={'pk': self.category.id}
        )

        response = self.client.patch(
            url,
            {'name': 'Updated Pizza'},
            format='json'
        )

        self.assertEqual(response.status_code, status.HTTP_200_OK)

        self.category.refresh_from_db()

        self.assertEqual(self.category.name, 'Updated Pizza')

    def test_admin_cannot_delete_category_with_food(self):
        self.authenticate(self.admin)

        url = reverse(
            'category-detail',
            kwargs={'pk': self.category.id}
        )

        response = self.client.delete(url)

        self.assertEqual(
            response.status_code,
            status.HTTP_400_BAD_REQUEST
        )

        self.assertTrue(
            Category.objects.filter(id=self.category.id).exists()
        )

    def test_admin_can_delete_empty_category(self):
        self.authenticate(self.admin)

        empty_category = Category.objects.create(
            name='Empty Category'
        )

        url = reverse(
            'category-detail',
            kwargs={'pk': empty_category.id}
        )

        response = self.client.delete(url)

        self.assertEqual(
            response.status_code,
            status.HTTP_204_NO_CONTENT
        )

        self.assertFalse(
            Category.objects.filter(id=empty_category.id).exists()
        )

    def test_duplicate_category_name_is_rejected(self):
        self.authenticate(self.admin)

        response = self.client.post(
            self.category_url,
            {'name': 'Pizza'},
            format='json'
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_400_BAD_REQUEST
        )

    def test_unauthenticated_user_cannot_create_category(self):
        response = self.client.post(
            self.category_url,
            {'name': 'Burger'},
            format='json'
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_401_UNAUTHORIZED
        )
