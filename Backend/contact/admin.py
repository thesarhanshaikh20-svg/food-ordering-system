
from django.contrib import admin
from .models import ContactMessage


@admin.register(ContactMessage)
class ContactMessageAdmin(admin.ModelAdmin):

    list_display = (
        'id',
        'name',
        'email',
        'subject',
        'is_read',
        'created_at',
    )

    list_filter = ('is_read', 'created_at')

    search_fields = (
        'name',
        'email',
        'subject',
        'message',
    )

    list_editable = ('is_read',)

    readonly_fields = ('created_at',)

    fieldsets = (
        ('Customer Details', {
            'fields': ('name', 'email')
        }),
        ('Message Details', {
            'fields': ('subject', 'message')
        }),
        ('Status', {
            'fields': ('is_read', 'created_at')
        }),
    )

    ordering = ('-created_at',)
