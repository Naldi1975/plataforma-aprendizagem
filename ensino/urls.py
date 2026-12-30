from django.contrib.auth import views as auth_views
from django.urls import path

from . import views

urlpatterns = [
    path("", views.selecionar_tipo, name="selecionar_tipo"),
    path("inicio/", views.inicio, name="inicio"),
    path("entrar/", auth_views.LoginView.as_view(template_name="ensino/entrar.html"), name="entrar"),
    path("sair/", auth_views.LogoutView.as_view(), name="sair"),
    path("diagnostico/", views.diagnostico, name="diagnostico"),
    path("resultado/", views.resultado, name="resultado"),
    path("painel/", views.painel, name="painel"),
    path("painel/<int:turma_id>/", views.detalhe_turma, name="detalhe_turma"),
]
