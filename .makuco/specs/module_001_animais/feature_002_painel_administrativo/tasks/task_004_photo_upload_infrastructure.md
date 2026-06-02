# TASK-CATDOG-004 — Infraestrutura de upload de fotos (multer + arquivos estáticos)

**Root**: `src/backend/`
**Branch**: `feature/TASK-CATDOG-004-photo-upload-infrastructure`
**Spec**: `.makuco/specs/module_001_animais/feature_002_painel_administrativo/spec_context.md`
**Part**: 4 de 7 — Upload de Fotos
**Generated**: 2026-06-01

---

## Context

O backend não tem infraestrutura de upload. Esta TASK instala `multer`, cria o endpoint `POST /api/admin/photos/upload` (protegido por sessão) que recebe um arquivo de imagem, salva em disco no diretório `uploads/` servido como estático, e retorna a URL pública. O frontend (TASK-006) usa essa URL para popular o array `photos` antes de enviar o payload ao CRUD de animais (TASK-003). Decisão MVP: armazenamento local em volume Docker — sem serviço externo.

---

## Scope

**In:**
- Instalar `multer` e `@types/multer`
- Criar `src/backend/src/domains/admin/photos/photo-upload.controller.ts` — router com `POST /upload`
- Criar `src/backend/src/shared/multer.ts` — configuração do multer (destino, filtro de tipo, limite de tamanho)
- Modificar `src/backend/src/index.ts` — servir `uploads/` como estático e registrar router de photos
- Criar diretório `src/backend/uploads/.gitkeep` — manter pasta no git sem commitar arquivos de imagem
- Adicionar `src/backend/uploads/*` (exceto `.gitkeep`) ao `.gitignore`

**Out:**
- Lógica de persistência de `photos[]` no animal — responsabilidade de TASK-003
- Remoção de arquivo físico ao deletar animal — fora do escopo MVP (arquivos orfãos tolerados)
- Otimização ou redimensionamento de imagem — fora do escopo MVP

---

## Files

| Action | Path | Why (≤5 words) |
|---|---|---|
| `create` | `src/backend/src/shared/multer.ts` | configurar multer middleware |
| `create` | `src/backend/src/domains/admin/photos/photo-upload.controller.ts` | endpoint upload protegido |
| `modify` | `src/backend/src/index.ts` | servir estático e registrar router |
| `create` | `src/backend/uploads/.gitkeep` | manter pasta no git |
| `modify` | `src/backend/.gitignore` | ignorar arquivos de upload |

---

## Implementation

### `shared/multer.ts` *(create)*

```typescript
import multer from 'multer';
import path from 'path';

const UPLOADS_DIR = path.join(__dirname, '../../uploads');
const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5MB
const ALLOWED_MIME_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, UPLOADS_DIR),
  filename: (_req, file, cb) => {
    const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
    cb(null, `${uniqueSuffix}${path.extname(file.originalname)}`);
  },
});

export const uploadMiddleware = multer({
  storage,
  limits: { fileSize: MAX_FILE_SIZE_BYTES },
  fileFilter: (_req, file, cb) => {
    if (ALLOWED_MIME_TYPES.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Tipo de arquivo não suportado. Use JPEG, PNG ou WebP.'));
    }
  },
});
```

### `photo-upload.controller.ts` *(create)*

**Reference pattern**: `admin-auth.controller.ts` (TASK-002) — padrão Router + requireAdminSession.

**Differences from reference**:
- `router.use(requireAdminSession)` na primeira linha
- `POST /upload`: usa `uploadMiddleware.single('photo')` como middleware da rota
- Se `req.file` ausente após multer → `400 { message: 'Nenhum arquivo enviado.' }`
- Resposta de sucesso: `201 { url: '/uploads/<filename>' }` — URL relativa ao backend
- Tratar erro de multer (tamanho ou tipo) com `400 { message: error.message }`

### `index.ts` *(modify)*

**Reference pattern**: padrão `app.use(express.static(...))` do Express.

**Changes**:
- Importar `path` (Node built-in)
- Importar `adminPhotoRouter` de `~/domains/admin/photos/photo-upload.controller`
- Adicionar **antes** dos routers: `app.use('/uploads', express.static(path.join(__dirname, '../uploads')))`
- Adicionar `app.use('/api/admin/photos', adminPhotoRouter)` junto aos outros routers admin

### `.gitignore` *(modify)*

Adicionar no final:
```
uploads/*
!uploads/.gitkeep
```

---

## Acceptance Criteria

- [ ] **Given** sessão válida e arquivo JPEG válido, **When** `POST /api/admin/photos/upload` com `multipart/form-data` campo `photo`, **Then** `201 { url: '/uploads/<filename>' }` e arquivo presente em `src/backend/uploads/`.
- [ ] **Given** URL retornada pelo upload, **When** `GET <BASE_URL>/uploads/<filename>` chamado, **Then** imagem servida com `Content-Type: image/jpeg` (ou png/webp).
- [ ] **Given** arquivo maior que 5MB, **When** upload tentado, **Then** `400` com mensagem de erro.
- [ ] **Given** arquivo `.txt` enviado, **When** upload tentado, **Then** `400` com mensagem de tipo não suportado.
- [ ] **Given** sem sessão, **When** `POST /api/admin/photos/upload`, **Then** `401`.
- [ ] `.gitignore` garante que arquivos em `uploads/` (exceto `.gitkeep`) não são commitados.

---

## API Notes

- **Endpoint upload**: `POST /api/admin/photos/upload`
  - **Input**: `multipart/form-data`, campo `photo` (arquivo de imagem)
  - **Success**: `201` — `{ url: string }` (URL relativa: `/uploads/<filename>`)
  - **Errors**: `400` — arquivo ausente, tipo inválido ou tamanho excedido; `401` — sem sessão

---

## Dependencies

- **Requires**: TASK-CATDOG-002 (`requireAdminSession` disponível)
- **Blocks**: TASK-CATDOG-006 (frontend chama endpoint de upload antes de salvar animal)