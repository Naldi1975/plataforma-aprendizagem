from django.contrib import admin

from .models import Habilidade, Questao, RecursoAberto, Reforco, Resposta, Turma

# Nomes que aparecem no topo e nas abas do painel administrativo.
admin.site.site_header = "Plataforma de aprendizagem"
admin.site.site_title = "Administração"
admin.site.index_title = "Painel de gestão"

@admin.register(RecursoAberto)
class RecursoAbertoAdmin(admin.ModelAdmin):
    list_display = ("titulo", "fonte", "licenca", "verificado_em")
    list_filter = ("licenca", "fonte")
    search_fields = ("titulo", "fonte", "observacao")


admin.site.register([Turma, Habilidade, Questao, Resposta, Reforco])
