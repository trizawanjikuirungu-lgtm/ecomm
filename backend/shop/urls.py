from django.urls import path

from . import views

urlpatterns = [
    path('categories/', views.CategoryList.as_view()),
    path('products/', views.ProductList.as_view()),
    path('products/<int:pk>/', views.ProductDetail.as_view()),
    path('register/', views.register),
    path('login/', views.login),
    path('orders/', views.OrderList.as_view()),
]
