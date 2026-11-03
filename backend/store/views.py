import requests
from functools import wraps
from django.shortcuts import render
from django.http import JsonResponse
from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status

from .models import Category, Product, Order
from .serializers import CategorySerializer, ProductSerializer
from core.firebase import verify_token


@api_view(['GET'])
def category_list(request):
    categories = Category.objects.all()
    serializer = CategorySerializer(categories, many=True)
    return Response(serializer.data)


@api_view(['GET'])
def product_list(request):
    products = Product.objects.filter(is_active=True)
    serializer = ProductSerializer(products, many=True)
    return Response(serializer.data)


def firebase_login_required(view_func):
    @wraps(view_func)
    def wrapper(request, *args, **kwargs):
        auth_header = request.headers.get('Authorization')
        if not auth_header or not auth_header.startswith('Bearer '):
            return JsonResponse({'error': 'No token provided'}, status=401)
        
        token = auth_header.split(' ')[1]
        decoded = verify_token(token)
        if not decoded:
            return JsonResponse({'error': 'Invalid or expired token'}, status=401)
        
        request.firebase_user = decoded
        return view_func(request, *args, **kwargs)
    return wrapper


@api_view(['POST'])
def create_order(request):
    data = request.data
    try:
        # Check both snake_case and camelCase keys so neither frontend format fails
        full_name = data.get('full_name') or data.get('fullName')
        phone_number = data.get('phone_number') or data.get('phoneNumber') or data.get('phone')
        email = data.get('email')
        town = data.get('town') or data.get('city')
        street_address = data.get('street_address') or data.get('streetAddress') or data.get('address')
        payment_method = data.get('payment_method') or data.get('paymentMethod')
        total_amount = data.get('total_amount') or data.get('totalAmount')
        items_summary = data.get('items_summary') or data.get('items')

        if isinstance(items_summary, list):
            items_summary = ", ".join([str(i) for i in items_summary])

        # 1. Format phone number for Google Sheets (+254 causes #ERROR! if not forced as text)
        if phone_number:
            phone_str = str(phone_number).strip()
            # Prefix with a single quote so Google Sheets treats it as plain text
            if phone_str.startswith('+') and not phone_str.startswith("'"):
                phone_number = f"'{phone_str}"
            else:
                phone_number = phone_str

        # 2. Save order in SQLite database
        order = Order.objects.create(
            full_name=full_name,
            phone_number=phone_number,
            email=email,
            town=town,
            street_address=street_address,
            payment_method=payment_method,
            total_amount=total_amount,
            items_summary=str(items_summary)
        )
        
        # 3. Forward order details to Google Apps Script Web App via GET
        google_script_url = "https://script.google.com/macros/s/AKfycbxU7YsJz14tvwcmsReKUK4gCH9dxKHkjgOj8BVg0-lnH03z02P1G8MGouj41m8MnjoZ8w/exec"
        
        payload = {
            "fullName": order.full_name,
            "phoneNumber": order.phone_number,
            "email": order.email,
            "town": order.town,
            "streetAddress": order.street_address,
            "paymentMethod": order.payment_method,
            "totalAmount": str(order.total_amount),
            "itemsSummary": order.items_summary
        }
        
        requests.get(google_script_url, params=payload, timeout=10)

        # 4. Return JSON response to React frontend
        return Response({'order_number': f"SK-{order.id}"}, status=status.HTTP_201_CREATED)

    except Exception as e:
        print("ORDER ERROR:", str(e))
        return Response({'error': str(e)}, status=status.HTTP_400_BAD_REQUEST)