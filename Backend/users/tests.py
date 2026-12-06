
from django.contrib.auth.models import User
from django.urls import reverse

from rest_framework import status
from rest_framework.test import APITestCase
from rest_framework.authtoken.models import Token

from .models import CustomerProfile


class UserAPITests(APITestCase):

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

        self.profile = CustomerProfile.objects.create(
            user=self.customer,
            phone='9876543210',
            address='Test Address'
        )

        self.register_url = reverse('register')
        self.login_url = reverse('login')
        self.logout_url = reverse('logout')
        self.profile_url = reverse('profile-list')
        self.admin_count_url = reverse('admin-user-count')

    def authenticate(self, user):
        self.client.force_authenticate(user=user)

    def test_customer_registration_successful(self):
        payload = {
            'username': 'newcustomer',
            'email': 'newcustomer@test.com',
            'password': 'StrongPass123!',
            'phone': '9876543211',
            'address': 'New Customer Address'
        }

        response = self.client.post(
            self.register_url,
            payload,
            format='json'
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_201_CREATED
        )

        self.assertTrue(
            User.objects.filter(username='newcustomer').exists()
        )

        user = User.objects.get(username='newcustomer')

        self.assertTrue(
            CustomerProfile.objects.filter(user=user).exists()
        )

        self.assertIn('token', response.data)

    def test_registration_rejects_short_password(self):
        payload = {
            'username': 'shortpassword',
            'email': 'short@test.com',
            'password': '123',
            'phone': '9876543212'
        }

        response = self.client.post(
            self.register_url,
            payload,
            format='json'
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_400_BAD_REQUEST
        )

    def test_registration_rejects_invalid_phone(self):
        payload = {
            'username': 'invalidphone',
            'email': 'phone@test.com',
            'password': 'StrongPass123!',
            'phone': '12345'
        }

        response = self.client.post(
            self.register_url,
            payload,
            format='json'
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_400_BAD_REQUEST
        )

    def test_registration_rejects_duplicate_email(self):
        payload = {
            'username': 'anothercustomer',
            'email': 'customer@test.com',
            'password': 'StrongPass123!',
            'phone': '9876543213'
        }

        response = self.client.post(
            self.register_url,
            payload,
            format='json'
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_400_BAD_REQUEST
        )

    def test_registration_rejects_duplicate_username(self):
        payload = {
            'username': 'customer',
            'email': 'another@test.com',
            'password': 'StrongPass123!',
            'phone': '9876543214'
        }

        response = self.client.post(
            self.register_url,
            payload,
            format='json'
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_400_BAD_REQUEST
        )

    def test_customer_login_successful(self):
        payload = {
            'email': 'customer@test.com',
            'password': 'TestPass123!'
        }

        response = self.client.post(
            self.login_url,
            payload,
            format='json'
        )

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn('token', response.data)
        self.assertEqual(
            response.data['user']['role'],
            'customer'
        )

    def test_login_with_invalid_password_fails(self):
        payload = {
            'email': 'customer@test.com',
            'password': 'WrongPassword123!'
        }

        response = self.client.post(
            self.login_url,
            payload,
            format='json'
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_400_BAD_REQUEST
        )

    def test_login_with_unknown_email_fails(self):
        payload = {
            'email': 'unknown@test.com',
            'password': 'TestPass123!'
        }

        response = self.client.post(
            self.login_url,
            payload,
            format='json'
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_400_BAD_REQUEST
        )

    def test_customer_logout_successful(self):
        token = Token.objects.create(user=self.customer)

        self.client.credentials(
            HTTP_AUTHORIZATION=f'Token {token.key}'
        )

        response = self.client.post(self.logout_url)

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertFalse(
            Token.objects.filter(user=self.customer).exists()
        )

    def test_customer_can_view_own_profile(self):
        self.authenticate(self.customer)

        response = self.client.get(self.profile_url)

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 1)
        self.assertEqual(
            response.data[0]['phone'],
            '9876543210'
        )

    def test_customer_can_create_own_profile(self):
        new_customer = User.objects.create_user(
            username='newprofilecustomer',
            email='profile@test.com',
            password='TestPass123!'
        )

        self.authenticate(new_customer)

        response = self.client.post(
            self.profile_url,
            {
                'phone': '9876543215',
                'address': 'New Profile Address'
            },
            format='json'
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_201_CREATED
        )

        self.assertTrue(
            CustomerProfile.objects.filter(
                user=new_customer
            ).exists()
        )

    def test_admin_can_view_customer_count(self):
        self.authenticate(self.admin)

        response = self.client.get(self.admin_count_url)

        self.assertEqual(response.status_code, status.HTTP_200_OK)

        self.assertEqual(response.data['total_users'], 1)

    def test_customer_cannot_view_admin_count(self):
        self.authenticate(self.customer)

        response = self.client.get(self.admin_count_url)

        self.assertEqual(
            response.status_code,
            status.HTTP_403_FORBIDDEN
        )

    def test_unauthenticated_user_cannot_access_profile(self):
        response = self.client.get(self.profile_url)

        self.assertEqual(
            response.status_code,
            status.HTTP_401_UNAUTHORIZED
        )
