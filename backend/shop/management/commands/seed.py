from django.core.management.base import BaseCommand

from shop.models import Category, Product

PRODUCTS = {
    'Electronics': [
        ('Wireless Mouse', 'Small 2.4GHz mouse with USB receiver.', 750, 25),
        ('Flash Disk 32GB', 'USB 3.0 flash disk.', 600, 40),
        ('Earphones', 'Wired earphones with microphone.', 350, 30),
    ],
    'Stationery': [
        ('Counter Book', '3 quire ruled counter book.', 220, 100),
        ('Scientific Calculator', 'Calculator for maths and science units.', 1400, 15),
        ('Ball Pens (Pack of 10)', 'Blue ink ball pens.', 150, 60),
    ],
    'Bags': [
        ('Laptop Backpack', 'Fits laptops up to 15.6 inches.', 1850, 12),
        ('Tote Bag', 'Canvas tote bag.', 500, 20),
    ],
}


class Command(BaseCommand):
    help = 'Add some sample products'

    def handle(self, *args, **options):
        for category_name, items in PRODUCTS.items():
            category, _ = Category.objects.get_or_create(name=category_name)
            for name, description, price, stock in items:
                Product.objects.get_or_create(
                    name=name,
                    defaults={
                        'category': category,
                        'description': description,
                        'price': price,
                        'stock': stock,
                    },
                )
        self.stdout.write('Sample products added.')
