from rest_framework import serializers
from .models import Crop_Batch, Batch_History, VoiceLog

class BatchHistorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Batch_History
        fields = '__all__'

class CropBatchSerializer(serializers.ModelSerializer):
    history = BatchHistorySerializer(many=True, read_only=True)

    class Meta:
        model = Crop_Batch
        fields = '__all__'

class VoiceLogSerializer(serializers.ModelSerializer):
    class Meta:
        model = VoiceLog
        fields = '__all__'