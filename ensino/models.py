from django.conf import settings
from django.db import models


class Turma(models.Model):
    nome = models.CharField(max_length=80)
    escola = models.CharField(max_length=120)
    ano_letivo = models.PositiveIntegerField()
    professor = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.PROTECT,
                                  related_name="turmas_que_leciona")
    alunos = models.ManyToManyField(settings.AUTH_USER_MODEL, blank=True,
                                    related_name="turmas")

    def __str__(self):
        return f"{self.nome} - {self.escola}"


class Habilidade(models.Model):
    codigo = models.CharField("código BNCC", max_length=20, unique=True)
    descricao = models.TextField("descrição")

    def __str__(self):
        return self.codigo


class Questao(models.Model):
    habilidade = models.ForeignKey(Habilidade, on_delete=models.PROTECT)
    enunciado = models.TextField()
    alternativa_a = models.CharField(max_length=300)
    alternativa_b = models.CharField(max_length=300)
    alternativa_c = models.CharField(max_length=300)
    alternativa_d = models.CharField(max_length=300)
    gabarito = models.CharField(max_length=1, choices=[(x, x) for x in "ABCD"])

    class Meta:
        verbose_name = "questão"
        verbose_name_plural = "questões"

    def __str__(self):
        return self.enunciado[:60]


class Resposta(models.Model):
    aluno = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE)
    questao = models.ForeignKey(Questao, on_delete=models.CASCADE)
    marcada = models.CharField(max_length=1, choices=[(x, x) for x in "ABCD"])
    respondida_em = models.DateTimeField(auto_now_add=True)

    @property
    def acertou(self):
        return self.marcada == self.questao.gabarito


class Reforco(models.Model):
    habilidade = models.ForeignKey(Habilidade, on_delete=models.CASCADE)
    titulo = models.CharField("título", max_length=120)
    link = models.URLField()

    class Meta:
        verbose_name = "reforço"

    def __str__(self):
        return self.titulo


class RecursoAberto(models.Model):
    # Catálogo de recursos educacionais abertos e gratuitos (ciência aberta).
    LICENCAS = [
        ("CC BY", "CC BY (uso livre com crédito)"),
        ("CC BY-SA", "CC BY-SA (uso livre com crédito e mesma licença)"),
        ("CC BY-NC", "CC BY-NC (uso livre sem fins comerciais)"),
        ("DOMINIO", "Domínio público"),
        ("VERIFICAR", "Ainda não verificada"),
    ]

    titulo = models.CharField("título", max_length=160)
    link = models.URLField("endereço (link)")
    fonte = models.CharField("fonte / instituição", max_length=120)
    licenca = models.CharField("licença", max_length=20, choices=LICENCAS, default="VERIFICAR")
    idioma = models.CharField(max_length=10, default="pt-BR")
    habilidade = models.ForeignKey(Habilidade, on_delete=models.SET_NULL, null=True, blank=True,
                                   help_text="Opcional: habilidade que este recurso ajuda a desenvolver.")
    observacao = models.TextField("observação", blank=True)
    verificado_em = models.DateField("licença verificada em", null=True, blank=True,
                                     help_text="Preencha depois de abrir o link e confirmar a licença.")

    class Meta:
        verbose_name = "recurso aberto"
        verbose_name_plural = "recursos abertos"
        ordering = ["fonte", "titulo"]

    def __str__(self):
        return f"{self.titulo} ({self.fonte})"
