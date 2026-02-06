from django.db import migrations, models


class Migration(migrations.Migration):

    dependencies = [
        ('website', '0002_alter_service_display_order_alter_service_image_and_more'),
    ]

    operations = [
        migrations.AddField(
            model_name='sitesetting',
            name='whatsapp_number',
            field=models.CharField(
                max_length=20,
                blank=True,
                help_text='WhatsApp number with country code, e.g. 919876543210',
            ),
        ),
    ]
