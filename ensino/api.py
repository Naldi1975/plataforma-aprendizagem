from rest_framework import serializers
from django.contrib.auth.models import User
from .models import Turma, Habilidade, Questao, Resposta, Reforco, RecursoAberto


class UsuarioSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ("id", "username", "first_name", "last_name", "email", "is_staff")


class HabilidadeSerializer(serializers.ModelSerializer):
    class Meta:
        model = Habilidade
        fields = ("id", "codigo", "descricao")


class QuestaoSerializer(serializers.ModelSerializer):
    habilidade = HabilidadeSerializer(read_only=True)

    class Meta:
        model = Questao
        fields = ("id", "habilidade", "enunciado", "alternativa_a", "alternativa_b", "alternativa_c", "alternativa_d")


class ReforcoSerializer(serializers.ModelSerializer):
    habilidade = HabilidadeSerializer(read_only=True)

    class Meta:
        model = Reforco
        fields = ("id", "habilidade", "titulo", "link")


class RespostaSerializer(serializers.ModelSerializer):
    questao = QuestaoSerializer(read_only=True)

    class Meta:
        model = Resposta
        fields = ("id", "questao", "marcada", "respondida_em")


class TurmaSerializer(serializers.ModelSerializer):
    professor = UsuarioSerializer(read_only=True)
    alunos_count = serializers.SerializerMethodField()

    class Meta:
        model = Turma
        fields = ("id", "nome", "escola", "ano_letivo", "professor", "alunos_count")

    def get_alunos_count(self, obj):
        return obj.alunos.count()


class RecursoAbertoSerializer(serializers.ModelSerializer):
    habilidade = HabilidadeSerializer(read_only=True)

    class Meta:
        model = RecursoAberto
        fields = ("id", "titulo", "link", "fonte", "licenca", "idioma", "habilidade", "observacao", "verificado_em")
