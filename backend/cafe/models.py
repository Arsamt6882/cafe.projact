from django.db import models
from django.contrib.auth.models import User


class MenuItem(models.Model):
    """آیتم‌های منوی کافه"""
    CATEGORY_CHOICES = [
        ('coffee', 'قهوه'),
        ('tea', 'چای'),
        ('cake', 'کیک و شیرینی'),
        ('cold', 'نوشیدنی سرد'),
        ('food', 'غذا'),
    ]
    name = models.CharField(max_length=100, verbose_name='نام')
    description = models.TextField(verbose_name='توضیحات', blank=True)
    price = models.DecimalField(max_digits=10, decimal_places=0, verbose_name='قیمت (تومان)')
    category = models.CharField(max_length=20, choices=CATEGORY_CHOICES, verbose_name='دسته‌بندی')
    image = models.ImageField(upload_to='menu/', null=True, blank=True, verbose_name='تصویر')
    is_available = models.BooleanField(default=True, verbose_name='موجود')
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        verbose_name = 'آیتم منو'
        verbose_name_plural = 'آیتم‌های منو'

    def __str__(self):
        return self.name


class Survey(models.Model):
    """نظرسنجی مشتریان"""
    RATING_CHOICES = [(i, str(i)) for i in range(1, 6)]

    user = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, blank=True, verbose_name='کاربر')
    name = models.CharField(max_length=100, verbose_name='نام')
    email = models.EmailField(verbose_name='ایمیل', blank=True)
    phone = models.CharField(max_length=15, blank=True, verbose_name='شماره تلفن')
    service_rating = models.IntegerField(choices=RATING_CHOICES, verbose_name='امتیاز خدمات')
    food_rating = models.IntegerField(choices=RATING_CHOICES, verbose_name='امتیاز کیفیت غذا')
    ambiance_rating = models.IntegerField(choices=RATING_CHOICES, verbose_name='امتیاز فضا')
    comment = models.TextField(blank=True, verbose_name='نظر')
    visit_date = models.DateField(verbose_name='تاریخ بازدید')
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        verbose_name = 'نظرسنجی'
        verbose_name_plural = 'نظرسنجی‌ها'

    def __str__(self):
        return f"{self.name} - {self.created_at.date()}"


class CustomerClub(models.Model):
    """باشگاه مشتریان"""
    LEVEL_CHOICES = [
        ('bronze', 'برنزی'),
        ('silver', 'نقره‌ای'),
        ('gold', 'طلایی'),
        ('platinum', 'پلاتینیوم'),
    ]
    user = models.OneToOneField(User, on_delete=models.CASCADE, verbose_name='کاربر')
    phone = models.CharField(max_length=15, verbose_name='شماره موبایل')
    birth_date = models.DateField(null=True, blank=True, verbose_name='تاریخ تولد')
    points = models.IntegerField(default=0, verbose_name='امتیاز')
    level = models.CharField(max_length=10, choices=LEVEL_CHOICES, default='bronze', verbose_name='سطح عضویت')
    total_purchases = models.DecimalField(max_digits=12, decimal_places=0, default=0, verbose_name='مجموع خرید')
    joined_at = models.DateTimeField(auto_now_add=True, verbose_name='تاریخ عضویت')

    class Meta:
        verbose_name = 'عضو باشگاه'
        verbose_name_plural = 'اعضای باشگاه'

    def __str__(self):
        return f"{self.user.get_full_name()} - {self.get_level_display()}"

    def update_level(self):
        if self.points >= 5000:
            self.level = 'platinum'
        elif self.points >= 2000:
            self.level = 'gold'
        elif self.points >= 500:
            self.level = 'silver'
        else:
            self.level = 'bronze'
        self.save()


class Reservation(models.Model):
    """رزرو میز"""
    user = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, blank=True)
    name = models.CharField(max_length=100, verbose_name='نام')
    phone = models.CharField(max_length=15, verbose_name='تلفن')
    date = models.DateField(verbose_name='تاریخ')
    time = models.TimeField(verbose_name='ساعت')
    guests = models.IntegerField(verbose_name='تعداد نفرات')
    note = models.TextField(blank=True, verbose_name='یادداشت')
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        verbose_name = 'رزرو'
        verbose_name_plural = 'رزروها'

    def __str__(self):
        return f"{self.name} - {self.date} {self.time}"
