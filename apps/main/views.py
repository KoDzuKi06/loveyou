from django.shortcuts import render
from django.http import JsonResponse

# Create your views here.

def index(request):
    """Главная страница с интерактивной карточкой сердец"""
    return render(request, 'index.html')

def tree(request):
    """Страница с деревом любви и таймером"""
    return render(request, 'tree.html')
