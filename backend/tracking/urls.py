from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import CropBatchViewSet, BatchHistoryViewSet, VoiceLogViewSet

router = DefaultRouter()
router.register(r'crops', CropBatchViewSet)
router.register(r'history', BatchHistoryViewSet)
router.register(r'voicelogs', VoiceLogViewSet)

urlpatterns = [
    path('', include(router.urls)),
]