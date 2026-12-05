
from django.contrib.auth import get_user_model
from django.db.models.signals import pre_delete
from django.dispatch import receiver

from .models import Order


User = get_user_model()


@receiver(pre_delete, sender=User)
def preserve_user_orders(sender, instance, **kwargs):
    Order.objects.filter(
        user_id=instance.pk
    ).update(
        account_deleted=True
    )
