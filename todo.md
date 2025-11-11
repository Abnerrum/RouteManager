# RouteManager - TODO

## Banco de Dados e Schema
- [x] Criar tabelas: routes, technicians, serviceOrders, routeStops
- [x] Implementar relacionamentos entre tabelas
- [x] Criar migrations do Drizzle

## API Backend (tRPC)
- [x] Implementar routers para rotas (criar, listar, atualizar, deletar)
- [x] Implementar routers para técnicos (CRUD)
- [x] Implementar routers para ordens de serviço (CRUD)
- [ ] Implementar importação de Excel com IA
- [ ] Implementar cálculo de distância e tempo estimado
- [ ] Implementar geocodificação de endereços

## Frontend - Dashboard
- [x] Criar layout principal com sidebar
- [x] Implementar Dashboard com estatísticas
- [x] Implementar filtros avançados (status, técnico, prioridade)
- [x] Criar listagem de rotas com cards
- [x] Implementar mudança de status por clique

## Frontend - Criação de Rotas
- [x] Criar página de criação de rotas
- [x] Implementar seleção de origem e destino
- [ ] Implementar adição de pontos intermediários
- [x] Integrar mapa para visualização
- [ ] Implementar cálculo automático de distância e tempo

## Frontend - Detalhes da Rota
- [x] Criar página de detalhes com estilo Waze
- [x] Integrar Google Maps (componente Map.tsx)
- [ ] Implementar marcadores animados (origem, paradas, destino)
- [x] Implementar card flutuante com informações
- [ ] Implementar linha de rota animada

## Frontend - Gerenciamento de Técnicos
- [x] Criar página de técnicos
- [x] Implementar cadastro de técnicos
- [x] Implementar edição e exclusão
- [x] Implementar especialidades customizáveis
- [ ] Exibir estatísticas de técnicos

## Frontend - Ordens de Serviço
- [x] Criar página de ordens de serviço
- [ ] Implementar importação de Excel
- [x] Implementar adição manual de ordens
- [x] Implementar listagem com filtros
- [ ] Implementar detalhes de cada ordem

## Funcionalidades Avançadas
- [ ] Sistema de prioridades (Baixa, Média, Alta, Urgente)
- [ ] Exportação em PDF
- [ ] Exportação em Excel/CSV
- [ ] Animações e micro-interações
- [ ] Responsividade mobile

## Testes e Validação
- [ ] Testar fluxo completo de criação de rota
- [ ] Testar importação de Excel
- [ ] Testar mapa interativo
- [ ] Testar filtros e buscas
- [ ] Testar exportação de dados

## Documentação
- [ ] Criar guia de execução no Visual Studio Code
- [ ] Documentar estrutura do projeto
- [ ] Documentar como rodar localmente
