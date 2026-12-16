# Texturas Customizadas do Mundo Bélico

Coloque aqui as texturas equiretangulares (2:1, recomendado `2048x1024` ou `4096x2048`) para substituir o gerador procedural automaticamente:

- `battleworld_color.png` — Mapa visual colorido do Mundo Bélico.
- `battleworld_id.png` — Color ID Map sem antialiasing onde cada domínio `id` (`1` a `41`) é pintado em `rgb(id, 0, 0)` e o oceano em `rgb(0, 0, 0)`.

Se qualquer um dos dois arquivos não existir, o motor ativa automaticamente o `ProceduralMapGenerator` como fallback.
