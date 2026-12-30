from collections import defaultdict

from django.contrib import messages
from django.contrib.auth.decorators import login_required
from django.contrib.auth.models import User
from django.db import transaction
from django.shortcuts import get_object_or_404, redirect, render

from .models import Habilidade, Questao, Reforco, Resposta, Turma


def selecionar_tipo(request):
    if request.user.is_authenticated:
        return redirect("inicio")
    return render(request, "ensino/selecionar_tipo.html")


@login_required
def inicio(request):
    # Só entra aqui quem estiver logado. Quem não estiver é mandado para a página de login.
    return render(request, "ensino/inicio.html")


def _monta_blocos(questoes, marcadas):
    # Prepara, para cada questão, as 4 alternativas e qual está marcada (se houver).
    blocos = []
    for questao in questoes:
        marcada = marcadas.get(questao.id, "")
        alternativas = [
            ("A", questao.alternativa_a, marcada == "A"),
            ("B", questao.alternativa_b, marcada == "B"),
            ("C", questao.alternativa_c, marcada == "C"),
            ("D", questao.alternativa_d, marcada == "D"),
        ]
        blocos.append({"questao": questao, "alternativas": alternativas})
    return blocos


@login_required
def diagnostico(request):
    questoes = list(Questao.objects.select_related("habilidade").order_by("id"))

    if request.method == "POST":
        marcadas = {}
        faltando = []
        for questao in questoes:
            marcada = request.POST.get(f"questao_{questao.id}", "")
            if marcada in ("A", "B", "C", "D"):
                marcadas[questao.id] = marcada
            else:
                faltando.append(questao.id)

        if faltando:
            messages.error(request, "Responda todas as questões antes de enviar.")
            return render(request, "ensino/diagnostico.html", {
                "blocos": _monta_blocos(questoes, marcadas),
                "faltando": faltando,
            })

        # Salva todas as respostas de uma vez. Se algo der errado, nada é salvo pela metade.
        with transaction.atomic():
            for questao in questoes:
                Resposta.objects.create(
                    aluno=request.user,
                    questao=questao,
                    marcada=marcadas[questao.id],
                )

        messages.success(request, "Diagnóstico enviado! Veja abaixo o resultado.")
        return redirect("resultado")

    return render(request, "ensino/diagnostico.html", {
        "blocos": _monta_blocos(questoes, {}),
        "faltando": [],
    })


@login_required
def resultado(request):
    # Pega só a resposta mais recente de cada questão (o aluno pode ter respondido mais de uma vez).
    respostas = (Resposta.objects
                 .filter(aluno=request.user)
                 .select_related("questao__habilidade")
                 .order_by("questao_id", "-respondida_em", "-id"))
    ultimas = {}
    for resposta in respostas:
        ultimas.setdefault(resposta.questao_id, resposta)

    if not ultimas:
        return render(request, "ensino/resultado.html", {"sem_respostas": True})

    acertos = sum(1 for r in ultimas.values() if r.acertou)
    erradas_por_habilidade = defaultdict(list)
    for resposta in ultimas.values():
        if not resposta.acertou:
            erradas_por_habilidade[resposta.questao.habilidade].append(resposta)

    # Busca os reforços de todas as habilidades erradas de uma vez só.
    reforcos_por_habilidade = defaultdict(list)
    for reforco in Reforco.objects.filter(habilidade__in=erradas_por_habilidade.keys()):
        reforcos_por_habilidade[reforco.habilidade_id].append(reforco)

    blocos = []
    for habilidade, erradas in erradas_por_habilidade.items():
        blocos.append({
            "habilidade": habilidade,
            "erradas": erradas,
            "reforcos": reforcos_por_habilidade[habilidade.id],
        })
    blocos.sort(key=lambda b: b["habilidade"].codigo)

    return render(request, "ensino/resultado.html", {
        "sem_respostas": False,
        "total": len(ultimas),
        "acertos": acertos,
        "blocos": blocos,
    })


@login_required
def painel(request):
    if not request.user.is_staff:
        messages.error(request, "Acesso restrito a professores.")
        return redirect("inicio")

    turmas = request.user.turmas_que_leciona.all()
    return render(request, "ensino/painel.html", {"turmas": turmas})


@login_required
def detalhe_turma(request, turma_id):
    if not request.user.is_staff:
        messages.error(request, "Acesso restrito a professores.")
        return redirect("inicio")

    turma = get_object_or_404(Turma, id=turma_id)

    if turma.professor != request.user:
        messages.error(request, "Você não leciona nessa turma.")
        return redirect("painel")

    # Alunos da turma
    alunos = turma.alunos.all()

    # Todas as questões
    questoes = Questao.objects.select_related("habilidade").order_by("id")
    habilidades = Habilidade.objects.order_by("codigo")

    # Respostas mais recentes de cada aluno
    respostas_por_aluno_questao = {}
    for resposta in (Resposta.objects
                     .filter(aluno__in=alunos)
                     .select_related("questao")
                     .order_by("questao_id", "-respondida_em", "-id")):
        chave = (resposta.aluno_id, resposta.questao_id)
        respostas_por_aluno_questao.setdefault(chave, resposta)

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
            "aluno": aluno,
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
            "habilidade": habilidade,
            "acertos": acertos_total,
            "total": total_pares,
        })

    return render(request, "ensino/detalhe_turma.html", {
        "turma": turma,
        "alunos_info": alunos_info,
        "habilidades_info": habilidades_info,
    })
