# Theemin - Plataforma de Aprendizado Personalizado com IA

Instale o Python 3.12 (python.org; no Windows, marque "Add to PATH").
Abra o terminal dentro desta pasta:

    python -m venv .venv
    .venv\Scripts\activate          (Windows)
    source .venv/bin/activate       (Mac ou Linux)
    pip install -r requirements.txt
    python manage.py makemigrations ensino
    python manage.py migrate
    python manage.py createsuperuser
    python manage.py runserver

Abra http://127.0.0.1:8000/admin e entre com o usuário criado.
Cadastre: 1 habilidade, 2 questões, 1 reforço e 1 turma.

Use apenas dados fictícios até a aprovação do Comitê de Ética.
