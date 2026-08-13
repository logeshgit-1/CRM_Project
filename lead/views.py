from rest_framework import viewsets
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework import status

from .models import Lead
from .serializers import LeadSerializer

import pandas as pd


class LeadViewSet(viewsets.ModelViewSet):

    queryset = Lead.objects.all()
    serializer_class = LeadSerializer

    @action(detail=False, methods=['post'], url_path='bulk-upload')
    def bulk_upload(self, request):

        file = request.FILES.get('file')

        if not file:
            return Response(
                {"error": "Please upload a file"},
                status=status.HTTP_400_BAD_REQUEST
            )

        try:

            if file.name.endswith('.csv'):
                df = pd.read_csv(file)

            elif file.name.endswith('.xlsx'):
                df = pd.read_excel(file)

            else:
                return Response(
                    {"error": "Only CSV and Excel files are allowed"},
                    status=status.HTTP_400_BAD_REQUEST
                )

            created_count = 0
            errors = []

            for index, row in df.iterrows():

                data = {
                    "name": row.get("name"),
                    "mobile": row.get("mobile"),
                    "email": row.get("email"),
                    "course": row.get("course"),
                    "branch": row.get("branch"),
                    "source": row.get("source"),
                    "status": row.get("status"),
                    "priority": row.get("priority"),
                    "notes": row.get("notes", ""),
                    "followup_date": row.get("followup_date"),
                    "followup_time": row.get("followup_time"),
                }

                serializer = LeadSerializer(data=data)

                if serializer.is_valid():
                    serializer.save()
                    created_count += 1
                else:
                    errors.append({
                        "row": index + 2,
                        "errors": serializer.errors
                    })

            return Response({
                "message": "Bulk upload completed",
                "created": created_count,
                "errors": errors
            })

        except Exception as e:

            return Response(
                {"error": str(e)},
                status=status.HTTP_400_BAD_REQUEST
            )