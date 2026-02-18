from django.urls import path
from .views import (
    CartDetailView, CartAddItemView, CartItemUpdateView,
    CartItemDeleteView, CartClearView
)

urlpatterns = [
    path('', CartDetailView.as_view(), name='cart-detail'),
    path('add/', CartAddItemView.as_view(), name='cart-add'),
    path('item/<int:item_id>/', CartItemUpdateView.as_view(), name='cart-item-update'),
    path('item/<int:item_id>/delete/', CartItemDeleteView.as_view(), name='cart-item-delete'),
    path('clear/', CartClearView.as_view(), name='cart-clear'),
]
