from django.urls import path, include
from rest_framework.routers import DefaultRouter
from dj_rest_auth.views import LoginView, LogoutView
from .views_api import QuestaoViewSet, RespostaViewSet, TurmaViewSet

router = DefaultRouter()
router.register(r'questoes', QuestaoViewSet, basename='questao')
router.register(r'respostas', RespostaViewSet, basename='resposta')
router.register(r'turmas', TurmaViewSet, basename='turma')

urlpatterns = [
    # Autenticação
    path('auth/login/', LoginView.as_view(), name='rest_login'),
    path('auth/logout/', LogoutView.as_view(), name='rest_logout'),
    # API
    path('', include(router.urls)),
]
