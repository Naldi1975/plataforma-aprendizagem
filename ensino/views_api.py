from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from django.db import transaction
from django.contrib.auth.models import User
from collections import defaultdict

from .models import Questao, Resposta, Reforco, Turma, Habilidade
from .api import (
    QuestaoSerializer, RespostaSerializer, UsuarioSerializer,
    HabilidadeSerializer, ReforcoSerializer, TurmaSerializer
)


class QuestaoViewSet(viewsets.ReadOnlyModelViewSet):
    """API de questões do diagnóstico."""
    queryset = Questao.objects.select_related("habilidade").all()
    serializer_class = QuestaoSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Questao.objects.select_related("habilidade").order_by("id")


class RespostaViewSet(viewsets.ViewSet):
    """API para submeter e consultar respostas."""
    permission_classes = [IsAuthenticated]

    @action(detail=False, methods=["post"])
    def submeter(self, request):
        """
        Submete todas as respostas do diagnóstico.
        Esperado: { "respostas": [{"questao_id": 1, "marcada": "A"}, ...] }
        """
        respostas_data = request.data.get("respostas", [])

        # Valida se todas as questões foram respondidas
        questoes = Questao.objects.all()
        questoes_respondidas = {r["questao_id"] for r in respostas_data}
        questoes_esperadas = {q.id for q in questoes}

        if questoes_respondidas != questoes_esperadas:
            faltando = questoes_esperadas - questoes_respondidas
            return Response(
                {"erro": f"Questões faltando: {faltando}"},
                status=status.HTTP_400_BAD_REQUEST
            )

        # Salva todas as respostas
        try:
            with transaction.atomic():
                for resposta_data in respostas_data:
                    questao_id = resposta_data.get("questao_id")
                    marcada = resposta_data.get("marcada")

                    if marcada not in ("A", "B", "C", "D"):
                        return Response(
                            {"erro": f"Resposta inválida para questão {questao_id}"},
                            status=status.HTTP_400_BAD_REQUEST
                        )

                    Resposta.objects.create(
                        aluno=request.user,
                        questao_id=questao_id,
                        marcada=marcada
                    )

            return Response({"mensagem": "Respostas salvas com sucesso!"}, status=status.HTTP_201_CREATED)
        except Exception as e:
            return Response({"erro": str(e)}, status=status.HTTP_400_BAD_REQUEST)

    @action(detail=False, methods=["get"])
    def resultado(self, request):
        """
        Retorna o resultado do diagnóstico do aluno logado.
        Inclui: total de acertos, habilidades com dificuldade, reforços.
        """
        respostas = (Resposta.objects
                     .filter(aluno=request.user)
                     .select_related("questao__habilidade")
                     .order_by("questao_id", "-respondida_em", "-id"))

        # Pega apenas a resposta mais recente por questão
        ultimas = {}
        for resposta in respostas:
            if resposta.questao_id not in ultimas:
                ultimas[resposta.questao_id] = resposta

        if not ultimas:
            return Response({
                "sem_respostas": True,
                "total": 0,
                "acertos": 0,
                "blocos": []
            })

        # Calcula acertos e agrupa por habilidade
        acertos = sum(1 for r in ultimas.values() if r.acertou)
        erradas_por_habilidade = defaultdict(list)

        for resposta in ultimas.values():
            if not resposta.acertou:
                erradas_por_habilidade[resposta.questao.habilidade.id].append(resposta)

        # Busca reforços
        reforcos_por_habilidade = defaultdict(list)
        for reforco in Reforco.objects.filter(habilidade__in=erradas_por_habilidade.keys()):
            reforcos_por_habilidade[reforco.habilidade_id].append(reforco)

        # Monta resposta
        blocos = []
        for habilidade_id, respostas_erradas in erradas_por_habilidade.items():
            habilidade = respostas_erradas[0].questao.habilidade
            blocos.append({
                "habilidade": HabilidadeSerializer(habilidade).data,
                "erradas": RespostaSerializer(respostas_erradas, many=True).data,
                "reforcos": ReforcoSerializer(reforcos_por_habilidade[habilidade_id], many=True).data,
            })

        blocos.sort(key=lambda b: b["habilidade"]["codigo"])

        return Response({
            "sem_respostas": False,
            "total": len(ultimas),
            "acertos": acertos,
            "blocos": blocos,
        })


class TurmaViewSet(viewsets.ReadOnlyModelViewSet):
    """API de turmas (para professor)."""
    serializer_class = TurmaSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        # Professor vê apenas suas turmas
        if self.request.user.is_staff:
            return Turma.objects.filter(professor=self.request.user)
        return Turma.objects.none()

    @action(detail=True, methods=["get"])
    def desempenho(self, request, pk=None):
        """
        Retorna o desempenho de todos os alunos de uma turma.
        """
        turma = self.get_object()

        # Verifica se é o professor da turma
        if turma.professor != request.user:
            return Response(
                {"erro": "Acesso negado"},
                status=status.HTTP_403_FORBIDDEN
            )

        alunos = turma.alunos.all()
        questoes = Questao.objects.select_related("habilidade").order_by("id")
        habilidades = Habilidade.objects.order_by("codigo")

        # Respostas mais recentes
        respostas_por_aluno_questao = {}
        for resposta in (Resposta.objects
                         .filter(aluno__in=alunos)
                         .select_related("questao")
                         .order_by("questao_id", "-respondida_em", "-id")):
            chave = (resposta.aluno_id, resposta.questao_id)
            if chave not in respostas_por_aluno_questao:
                respostas_por_aluno_questao[chave] = resposta

        # Desempenho por aluno
        alunos_info = []
        for aluno in alunos:
            respostas_aluno = [
                respostas_por_aluno_questao.get((aluno.id, q.id))
                for q in questoes
            ]
            respondeu = any(r is not None for r in respostas_aluno)
            acertos = sum(1 for r in respostas_aluno if r and r.acertou)
            total = len([r for r in respostas_aluno if r is not None])

            alunos_info.append({
                "aluno": UsuarioSerializer(aluno).data,
                "respondeu": respondeu,
                "acertos": acertos,
                "total": total,
            })

        # Desempenho por habilidade
        habilidades_info = []
        for habilidade in habilidades:
            questoes_habil = questoes.filter(habilidade=habilidade)
            total_pares = len(alunos) * len(questoes_habil)

            if total_pares == 0:
                acertos_total = 0
            else:
                acertos_total = sum(
                    1 for aluno in alunos
                    for q in questoes_habil
                    if respostas_por_aluno_questao.get((aluno.id, q.id), None) and
                       respostas_por_aluno_questao.get((aluno.id, q.id)).acertou
                )

            habilidades_info.append({
                "habilidade": HabilidadeSerializer(habilidade).data,
                "acertos": acertos_total,
                "total": total_pares,
            })

        return Response({
            "turma": TurmaSerializer(turma).data,
            "alunos_info": alunos_info,
            "habilidades_info": habilidades_info,
        })
