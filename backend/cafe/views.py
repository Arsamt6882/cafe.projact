from rest_framework import viewsets, status, generics
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated, AllowAny
from rest_framework.response import Response
from rest_framework.authtoken.models import Token
from django.contrib.auth import authenticate
from django.contrib.auth.models import User
from django.db.models import Avg

from .models import MenuItem, Survey, CustomerClub, Reservation
from .serializers import (
    MenuItemSerializer, SurveySerializer, CustomerClubSerializer,
    ReservationSerializer, RegisterSerializer, UserSerializer
)


# ─────────────────────────── Auth ───────────────────────────

@api_view(['POST'])
@permission_classes([AllowAny])
def register_view(request):
    serializer = RegisterSerializer(data=request.data)
    if serializer.is_valid():
        user = serializer.save()
        # ایجاد عضویت باشگاه مشتریان به صورت خودکار
        CustomerClub.objects.create(
            user=user,
            phone=request.data.get('phone', '')
        )
        token, _ = Token.objects.get_or_create(user=user)
        return Response({
            'token': token.key,
            'user': UserSerializer(user).data,
            'message': 'ثبت‌نام با موفقیت انجام شد'
        }, status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(['POST'])
@permission_classes([AllowAny])
def login_view(request):
    username = request.data.get('username')
    password = request.data.get('password')
    user = authenticate(username=username, password=password)
    if user:
        token, _ = Token.objects.get_or_create(user=user)
        club = None
        try:
            club = CustomerClubSerializer(user.customerclub).data
        except CustomerClub.DoesNotExist:
            pass
        return Response({
            'token': token.key,
            'user': UserSerializer(user).data,
            'club': club,
        })
    return Response({'error': 'نام کاربری یا رمز عبور اشتباه است'}, status=status.HTTP_400_BAD_REQUEST)


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def logout_view(request):
    request.user.auth_token.delete()
    return Response({'message': 'خروج موفق'})


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def profile_view(request):
    user = request.user
    club = None
    try:
        club = CustomerClubSerializer(user.customerclub).data
    except CustomerClub.DoesNotExist:
        pass
    return Response({'user': UserSerializer(user).data, 'club': club})


# ─────────────────────────── Menu ───────────────────────────

class MenuItemViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = MenuItem.objects.filter(is_available=True)
    serializer_class = MenuItemSerializer
    permission_classes = [AllowAny]

    def get_queryset(self):
        qs = super().get_queryset()
        category = self.request.query_params.get('category')
        if category:
            qs = qs.filter(category=category)
        return qs


# ─────────────────────────── Survey ───────────────────────────

@api_view(['GET', 'POST'])
@permission_classes([AllowAny])
def survey_view(request):
    if request.method == 'GET':
        surveys = Survey.objects.all().order_by('-created_at')[:20]
        stats = Survey.objects.aggregate(
            avg_service=Avg('service_rating'),
            avg_food=Avg('food_rating'),
            avg_ambiance=Avg('ambiance_rating'),
        )
        return Response({
            'surveys': SurveySerializer(surveys, many=True).data,
            'stats': stats,
            'total': Survey.objects.count(),
        })
    serializer = SurveySerializer(data=request.data)
    if serializer.is_valid():
        survey = serializer.save(user=request.user if request.user.is_authenticated else None)
        # امتیاز به باشگاه مشتریان
        if request.user.is_authenticated:
            try:
                club = request.user.customerclub
                club.points += 50
                club.update_level()
            except CustomerClub.DoesNotExist:
                pass
        return Response(SurveySerializer(survey).data, status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


# ─────────────────────────── Customer Club ───────────────────────────

@api_view(['GET', 'PUT'])
@permission_classes([IsAuthenticated])
def customer_club_view(request):
    try:
        club = request.user.customerclub
    except CustomerClub.DoesNotExist:
        return Response({'error': 'عضویت یافت نشد'}, status=404)

    if request.method == 'GET':
        return Response(CustomerClubSerializer(club).data)

    serializer = CustomerClubSerializer(club, data=request.data, partial=True)
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data)
    return Response(serializer.errors, status=400)


# ─────────────────────────── Reservation ───────────────────────────

@api_view(['GET', 'POST'])
@permission_classes([AllowAny])
def reservation_view(request):
    if request.method == 'POST':
        serializer = ReservationSerializer(data=request.data)
        if serializer.is_valid():
            reservation = serializer.save(
                user=request.user if request.user.is_authenticated else None
            )
            return Response(ReservationSerializer(reservation).data, status=201)
        return Response(serializer.errors, status=400)

    if request.user.is_authenticated:
        reservations = Reservation.objects.filter(user=request.user).order_by('-created_at')
        return Response(ReservationSerializer(reservations, many=True).data)
    return Response([])
