from rest_framework.test import APITestCase
from rest_framework import status

from .models import ContactMessage


class ContactMessageTests(APITestCase):

    def setUp(self):
        self.url = '/api/contact/'

        self.valid_data = {
            'name': 'Sarhan',
            'email': 'sarhan@example.com',
            'subject': 'Test Message',
            'message': 'This is a valid test message.'
        }

    # 1. Valid contact message submission
    def test_create_contact_message(self):
        response = self.client.post(
            self.url,
            self.valid_data,
            format='json'
        )

        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(ContactMessage.objects.count(), 1)

    # 2. Unauthenticated user can submit message
    def test_unauthenticated_user_can_submit_message(self):
        response = self.client.post(
            self.url,
            self.valid_data,
            format='json'
        )

        self.assertEqual(response.status_code, status.HTTP_201_CREATED)

    # 3. Empty name rejected
    def test_empty_name_rejected(self):
        data = self.valid_data.copy()
        data['name'] = ''

        response = self.client.post(self.url, data, format='json')

        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)

    # 4. Spaces-only name rejected
    def test_spaces_only_name_rejected(self):
        data = self.valid_data.copy()
        data['name'] = '     '

        response = self.client.post(self.url, data, format='json')

        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)

    # 5. Empty subject rejected
    def test_empty_subject_rejected(self):
        data = self.valid_data.copy()
        data['subject'] = ''

        response = self.client.post(self.url, data, format='json')

        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)

    # 6. Spaces-only subject rejected
    def test_spaces_only_subject_rejected(self):
        data = self.valid_data.copy()
        data['subject'] = '     '

        response = self.client.post(self.url, data, format='json')

        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)

    # 7. Message shorter than 10 characters rejected
    def test_short_message_rejected(self):
        data = self.valid_data.copy()
        data['message'] = 'Short'

        response = self.client.post(self.url, data, format='json')

        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)

    # 8. Invalid email rejected
    def test_invalid_email_rejected(self):
        data = self.valid_data.copy()
        data['email'] = 'invalid-email'

        response = self.client.post(self.url, data, format='json')

        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)

    # 9. Extra spaces are removed from text fields
    def test_text_fields_are_trimmed(self):
        data = self.valid_data.copy()
        data['name'] = '  Sarhan  '
        data['subject'] = '  Test Subject  '
        data['message'] = '  This is a valid test message.  '

        response = self.client.post(self.url, data, format='json')

        self.assertEqual(response.status_code, status.HTTP_201_CREATED)

        message = ContactMessage.objects.latest('created_at')

        self.assertEqual(message.name, 'Sarhan')
        self.assertEqual(message.subject, 'Test Subject')
        self.assertEqual(message.message, 'This is a valid test message.')

    # 10. Read-only fields are not controlled by the user
    def test_read_only_fields_are_protected(self):
        data = self.valid_data.copy()
        data['id'] = 999

        response = self.client.post(self.url, data, format='json')

        self.assertEqual(response.status_code, status.HTTP_201_CREATED)

        message = ContactMessage.objects.latest('created_at')

        self.assertNotEqual(message.id, 999)
        self.assertIsNotNone(message.created_at)
        self.assertFalse(message.is_read)