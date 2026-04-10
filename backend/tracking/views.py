from rest_framework import viewsets
from .models import Crop_Batch, Batch_History, VoiceLog
from .serializers import CropBatchSerializer, BatchHistorySerializer, VoiceLogSerializer

class CropBatchViewSet(viewsets.ModelViewSet):
    queryset = Crop_Batch.objects.all()
    serializer_class = CropBatchSerializer

class BatchHistoryViewSet(viewsets.ModelViewSet):
    queryset = Batch_History.objects.all()
    serializer_class = BatchHistorySerializer

class VoiceLogViewSet(viewsets.ModelViewSet):
    queryset = VoiceLog.objects.all()
    serializer_class = VoiceLogSerializer
