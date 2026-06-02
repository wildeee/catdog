# TASK-CATDOG-001 — Estender DonorSchema com campo phone

**Root**: `src/backend/`
**Branch**: `feature/TASK-CATDOG-001-extend-donor-phone`
**Spec**: `.makuco/specs/module_001_animais/feature_002_painel_administrativo/spec_context.md`
**Part**: 1 de 7 — Modelo de Dados
**Generated**: 2026-06-01

---

## Context

O `DonorSchema` atual tem apenas `name` e `city`. O painel precisa armazenar o telefone do doador no cadastro de um animal (RN-08: campo armazenado, nunca exposto em rotas públicas). Esta TASK adiciona `phone` ao schema/interface e exporta o tipo `DonorAdmin` para uso exclusivo em contextos admin.

---

## Scope

**In:**
- Adicionar `phone?: string` à interface `Donor` (opcional para compatibilidade com documentos existentes no banco)
- Exportar interface `DonorAdmin` com `phone: string` obrigatório (usado em TASK-003)
- Adicionar `phone: { type: String, required: true, trim: true }` ao `DonorSchema`
- Confirmar (leitura) que `DONOR_PUBLIC_FIELDS = 'name city'` em `animal.repository.ts` continua inalterado

**Out:**
- `animal.repository.ts` — não modificar
- Rotas públicas `GET /api/animals` e `GET /api/animals/:id` — não modificar
- Frontend `animal.types.ts` e `DonorPublic` — não modificar

---

## Files

| Action | Path | Why (≤5 words) |
|---|---|---|
| `modify` | `src/backend/src/domains/donors/donor.schema.ts` | adicionar campo phone e DonorAdmin |

---

## Implementation

### `donor.schema.ts` *(modify)*

**Reference pattern**: campos `name` e `city` no mesmo arquivo.

**Differences from reference**:
- Adicionar `phone?: string` à interface `Donor` (com `?` — compatibilidade com documentos existentes sem phone)
- Exportar nova interface logo após `Donor`:
  ```typescript
  export interface DonorAdmin extends Donor {
    phone: string;
  }
  ```
- No `DonorSchema`, adicionar após `city`:
  ```typescript
  phone: { type: String, required: true, trim: true }
  ```
- Adicionar `DonorAdminDocument = DonorAdmin & Document` (necessário para TASK-003 tipar queries admin que retornam phone)

---

## Acceptance Criteria

- [ ] **Given** o schema atualizado, **When** compilado com `tsc --noEmit`, **Then** zero erros de tipo.
- [ ] **Given** `DonorModel.create({ name: 'X', city: 'Y', phone: '(41) 99999-0000' })`, **Then** documento persiste com `phone`.
- [ ] **Given** `GET /api/animals` chamado, **When** resposta inspecionada, **Then** `phone` ausente de todos os objetos `donor` (DONOR_PUBLIC_FIELDS não alterado).
- [ ] **Given** documentos `Donor` existentes sem `phone`, **When** populados via `populate('donor', 'name city')`, **Then** nenhum erro de runtime ou validação.

---

## Dependencies

- **Requires**: nenhuma
- **Blocks**: TASK-CATDOG-003 (usa `DonorAdmin` com phone), TASK-CATDOG-007 (testes de admin verificam phone)