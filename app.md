# PROMPT MASTER — DESENVOLVIMENTO DO SISTEMA DE GESTÃO INTELIGENTE MBARAAYA

## 1. CONTEXTO E OBJECTIVO DO PROJECTO

Desenvolve um sistema profissional de gestão empresarial denominado **MBARAAYA — Sistema de Gestão Inteligente**, destinado à empresa MBARAYA COMÉRCIO E SERVIÇOS, LDA.

O sistema deverá substituir integralmente os processos manuais actualmente realizados em papel e Excel, centralizando o registo de vendas, entradas, saídas, transferências, estoque e produção automática de relatórios.

Actualmente, os funcionários registam informações em pequenos papéis, transferem os dados para folhas Excel, elaboram mapas diários de vendas, consolidam esses mapas num relatório mensal e, posteriormente, transferem novamente as informações para um relatório geral da empresa.

Este processo é demorado, repetitivo e sujeito a erros.

**O objectivo é registar cada operação uma única vez e fazer com que todos os relatórios sejam produzidos automaticamente a partir da base de dados.**

Não criar simplesmente uma aplicação de registo de vendas. Criar um verdadeiro sistema integrado de gestão empresarial, com controlo operacional, financeiro, comercial e de estoque.

---

## 2. ORGANIZAÇÃO DA EMPRESA

O sistema deverá representar a estrutura operacional da MBARAAYA através de três unidades:

### A. CENTRAL — TANDU-FARI
- Unidade responsável pelo registo das vendas realizadas na loja central.
- Registo de entradas e saídas de produtos.
- Consulta do estoque disponível na central.
- Emissão de mapas diários de vendas.
- Consulta dos movimentos realizados na unidade.

### B. LOJA AFILIADA — MADEIRA
- Unidade responsável pelas vendas realizadas na Madeira.
- Registo independente das vendas.
- Registo de entradas e saídas.
- Consulta do estoque local.
- Emissão de mapas diários e relatórios próprios.

### C. STOCK CENTRAL — ARMAZÉM
- Unidade responsável pelo controlo geral dos produtos armazenados.
- Registo de entradas provenientes dos fornecedores.
- Registo de saídas destinadas às lojas.
- Controlo das quantidades existentes.
- Controlo de produtos montados e por montar, quando aplicável.
- Histórico de todos os movimentos.

### Regra fundamental

As três unidades devem estar integradas na mesma base de dados.

Uma transferência do STOCK CENTRAL para TANDU-FARI ou MADEIRA deverá gerar automaticamente:
1. Uma saída no local de origem.
2. Uma entrada no local de destino.
3. Um registo de transferência.
4. A actualização dos saldos de estoque das duas unidades.

Não permitir que a mesma operação tenha de ser registada manualmente em diferentes locais.

---

## 3. IDENTIDADE VISUAL E EXPERIÊNCIA DO UTILIZADOR

Quero uma interface com aparência de software empresarial profissional, inspirada na qualidade visual e organização dos sistemas desktop desenvolvidos em C#/.NET e Java.

Referências visuais:
- Microsoft Windows Desktop Business Applications.
- Microsoft Dynamics.
- Sistemas ERP empresariais.
- Interfaces profissionais de aplicações Java Swing/JavaFX e C# WPF.

Não quero uma interface com aparência de landing page, site institucional ou dashboard genérico de template.

### Características visuais
- Interface empresarial moderna, elegante e organizada.
- Sidebar lateral fixa e profissional.
- Barra superior com identificação do utilizador, unidade activa, notificações e perfil.
- Tabelas densas, bem organizadas e com cabeçalhos claros.
- Formulários estruturados em secções.
- Botões de acção com ícones.
- Janelas modais para operações rápidas.
- Filtros avançados.
- Pesquisa instantânea.
- Indicadores financeiros em cards discretos.
- Gráficos profissionais.
- Suporte a ecrãs de computador e tablets.
- Responsividade para telemóveis.

Utilizar uma paleta empresarial sóbria, com azul-escuro, branco, cinza e detalhes em verde ou laranja.

A interface deve transmitir confiança, precisão, controlo e profissionalismo.

Toda a aplicação deverá estar em português, utilizando a terminologia habitual em Angola e a moeda Kz (AOA).

---

## 4. MÓDULO DE AUTENTICAÇÃO E PERMISSÕES

Implementar autenticação segura e controlo de acessos baseado em funções (RBAC).

Criar os seguintes perfis:

**Administrador geral**
- Acesso a todas as unidades.
- Gestão de utilizadores.
- Configuração do sistema.
- Consulta de todos os relatórios.
- Gestão de produtos, estoque e vendas.

**Director / Gerência**
- Acesso aos indicadores gerais.
- Consulta das vendas das duas lojas.
- Consulta do estoque central e das lojas.
- Consulta dos relatórios consolidados.
- Consulta dos resultados financeiros.

**Responsável da Central**
- Registo de vendas da Tandu-Fari.
- Registo de entradas e saídas da unidade.
- Consulta do estoque local.
- Emissão de relatórios da central.

**Responsável da Madeira**
- Registo de vendas da Madeira.
- Registo de entradas e saídas da unidade.
- Consulta do estoque local.
- Emissão de relatórios da Madeira.

**Responsável pelo Stock**
- Registo de entradas.
- Registo de saídas.
- Gestão de transferências.
- Consulta do estoque.
- Consulta dos movimentos.

**Vendedor / Operador**
- Registo de vendas.
- Consulta dos seus próprios registos, conforme permissões atribuídas.

As permissões deverão ser configuráveis.

Todas as operações importantes devem guardar o utilizador responsável, data, hora e unidade onde foram realizadas.

---

## 5. MÓDULO DE CADASTROS

Criar uma área central de cadastros.

### 5.1. Clientes
Campos:
- Nome completo.
- Telefone principal.
- Telefone alternativo.
- Endereço.
- Observações.
- Data de cadastro.

Implementar pesquisa por nome e telefone, com autocomplete.

Ao iniciar uma venda, se o cliente já existir, os seus dados devem ser automaticamente apresentados.

Evitar duplicação de clientes.

### 5.2. Produtos

Cadastrar os produtos comercializados pela empresa.

Categorias:
- Motorizadas.
- Motores.
- Outros produtos, caso venham a ser adicionados futuramente.

Campos:
- Código.
- Nome/modelo.
- Categoria.
- Marca.
- Descrição.
- Preço de custo.
- Preço de venda.
- Estado.
- Observações.

Permitir adicionar novos modelos sem necessidade de alterar o código da aplicação.

### 5.3. Fornecedores
- Nome.
- Contacto.
- Endereço.
- NIF, quando aplicável.
- Observações.

### 5.4. Funcionários e vendedores
- Nome.
- Contacto.
- Função.
- Unidade.
- Estado.
- Utilizador associado.

---

## 6. MÓDULO DE REGISTO DE VENDAS

Este é um dos módulos mais importantes do sistema.

Criar um formulário profissional para registar vendas de motorizadas e motores.

### 6.1. Dados da venda

- Número automático da venda.
- Data da operação.
- Loja onde ocorreu a venda.
- Nome do cliente, com autocomplete.
- Telefone do cliente.
- Vendedor responsável.
- Observações.

### 6.2. Produtos da venda

Permitir adicionar vários produtos numa única venda.

O formulário deverá funcionar com uma tabela dinâmica:

| Produto | Quantidade | Preço unitário | Total |
|---|---:|---:|---:|
| BALDEX 50 | 2 | 680.000 | 1.360.000 |
| BOXER 125 | 1 | 1.100.000 | 1.100.000 |

Funcionalidades:
- Adicionar produto.
- Remover produto.
- Alterar quantidade.
- Definir preço de venda.
- Calcular automaticamente o subtotal.
- Calcular o valor total da venda.
- Aplicar desconto, se autorizado.
- Registar observações.

### 6.3. Informações financeiras

Registar:
- Custo unitário.
- Preço de venda.
- Quantidade.
- Custo total.
- Valor total da venda.
- Lucro bruto.
- Valor recebido.
- Valor pendente.
- Estado do pagamento.

Estados de pagamento:
- Pago.
- Parcialmente pago.
- Pendente.

Métodos de pagamento configuráveis:
- Numerário.
- Transferência bancária.
- Multicaixa.
- Outros.

### 6.4. Regras automáticas

Ao confirmar uma venda:
1. Gerar um número único de venda.
2. Guardar a venda e os respectivos itens.
3. Associar a venda à loja correspondente.
4. Actualizar automaticamente o estoque.
5. Registar a saída dos produtos.
6. Actualizar o relatório diário.
7. Actualizar o relatório mensal.
8. Actualizar o dashboard.
9. Actualizar os indicadores de desempenho do vendedor.

A operação deve ser realizada numa única transacção de base de dados.

Não permitir a venda de quantidades superiores ao estoque disponível, salvo se existir uma permissão especial e uma regra de negócio expressamente configurada.

---

## 7. MÓDULO DE ESTOQUE E MOVIMENTAÇÃO DE PRODUTOS

Desenvolver um módulo completo de gestão de estoque.

O sistema deverá controlar individualmente o estoque de:
- STOCK CENTRAL.
- TANDU-FARI.
- MADEIRA.

### 7.1. Registo de entradas

Campos:
- Número do movimento.
- Data.
- Produto/modelo.
- Quantidade.
- Fornecedor.
- Custo unitário.
- Local de destino.
- Documento de referência.
- Responsável.
- Observações.

### 7.2. Registo de saídas

Campos:
- Número do movimento.
- Data.
- Produto/modelo.
- Quantidade.
- Local de origem.
- Destino ou motivo da saída.
- Responsável.
- Observações.

Motivos possíveis:
- Transferência para outra loja.
- Venda.
- Devolução ao fornecedor.
- Avaria.
- Ajuste de inventário.
- Outros.

### 7.3. Transferências

Criar um formulário específico para transferências entre:
- STOCK CENTRAL → TANDU-FARI.
- STOCK CENTRAL → MADEIRA.
- TANDU-FARI → STOCK CENTRAL.
- MADEIRA → STOCK CENTRAL.
- TANDU-FARI → MADEIRA.
- MADEIRA → TANDU-FARI.

Cada transferência deve ter:
- Local de origem.
- Local de destino.
- Produto.
- Quantidade.
- Data.
- Responsável.
- Estado da transferência.
- Observações.

Utilizar estados como:
- Pendente.
- Em trânsito.
- Recebida.
- Cancelada.

O estoque de destino só deve ser actualizado quando a recepção for confirmada, mantendo o produto em trânsito separado do estoque disponível.

### 7.4. Controlo de estado dos produtos

O sistema deverá permitir acompanhar:
- Produtos existentes.
- Produtos disponíveis.
- Produtos reservados.
- Produtos vendidos.
- Produtos em trânsito.
- Produtos montados.
- Produtos por montar.
- Produtos danificados, quando aplicável.

Não misturar o estado físico de montagem com a localização do produto.

Um produto pode estar montado e continuar no STOCK CENTRAL, por exemplo.

### 7.5. Mapa diário de entradas e saídas

Inspirar-se no ficheiro CONTROLO ENTRADAS E SAÍDAS GERAL DEZEMBRO.xlsx.

Criar um mapa automático com a seguinte estrutura:

| Nº | Modelo | Existente | Entradas | Saídas | Restante |
|---|---|---:|---:|---:|---:|

Apresentar os dados separados por:
- STOCK.
- TANDU-FARI.
- MADEIRA.

Incluir uma coluna de total consolidado.

Fórmula de controlo:

Restante = Existente + Entradas - Saídas.

O relatório deve permitir visualizar os movimentos por dia, mês, intervalo de datas, produto e unidade.

O sistema deverá manter o histórico diário, sem substituir os registos dos dias anteriores.

---

## 8. MÓDULO DE RELATÓRIOS DE VENDAS

Eliminar completamente a necessidade de criar mapas de vendas manualmente em Excel.

Todos os relatórios devem ser gerados a partir das vendas registadas.

### 8.1. Mapa diário de vendas

Criar um relatório que apresente:
- Número da venda.
- Data.
- Cliente.
- Telefone.
- Produto/modelo.
- Quantidade.
- Preço unitário.
- Valor total.
- Vendedor.
- Loja.
- Estado do pagamento.

Permitir filtrar por dia e unidade.

### 8.2. Relatório mensal de vendas

O relatório mensal deverá consolidar automaticamente todos os mapas diários do mês.

Apresentar:
- Total de motorizadas vendidas.
- Total de motores vendidos.
- Quantidade total de produtos vendidos.
- Faturamento.
- Custo total.
- Lucro bruto.
- Valores recebidos.
- Valores pendentes.
- Vendas da Tandu-Fari.
- Vendas da Madeira.
- Total geral consolidado.

Permitir comparar os resultados entre as duas lojas.

### 8.3. Relatório geral da empresa

Criar um relatório consolidado destinado à Direcção.

Deverá integrar automaticamente:

**Vendas**
- Relatório da Tandu-Fari.
- Relatório da Madeira.
- Total geral das vendas.

**Estoque**
- Estoque do armazém central.
- Estoque da Tandu-Fari.
- Estoque da Madeira.
- Entradas.
- Saídas.
- Transferências.
- Produtos montados.
- Produtos por montar.
- Existências finais.

**Indicadores financeiros**
- Faturamento total.
- Custos.
- Lucro bruto.
- Despesas.
- Resultado estimado.
- Valores pendentes.

O relatório geral deverá funcionar como um documento consolidado da empresa, sem necessidade de copiar informações de outros relatórios.

---

## 9. MÓDULO DE DASHBOARD E GESTÃO

Criar um dashboard executivo com indicadores em tempo real.

### Indicadores principais
- Total de vendas do dia.
- Vendas do mês.
- Faturamento mensal.
- Lucro bruto.
- Total de motorizadas vendidas.
- Total de motores vendidos.
- Valores recebidos.
- Valores pendentes.
- Estoque total disponível.
- Produtos com estoque baixo.

### Gráficos
- Vendas por dia.
- Vendas por mês.
- Comparação Tandu-Fari vs. Madeira.
- Vendas por modelo.
- Desempenho dos vendedores.
- Evolução do faturamento.
- Distribuição do estoque por unidade.

### Filtros
- Hoje.
- Esta semana.
- Este mês.
- Mês anterior.
- Este ano.
- Intervalo personalizado.
- Unidade.

Os indicadores deverão respeitar as permissões do utilizador.

---

## 10. MÓDULO DE METAS, VENDEDORES E DESPESAS

Utilizar como referência as funcionalidades presentes no ficheiro MADEIRA DEZEMBRO.xlsx.

### Metas
- Definir metas mensais de quantidade de motorizadas.
- Definir metas de faturamento.
- Acompanhar percentagem atingida.
- Comparar resultados entre meses.

### Vendedores
- Identificação.
- Quantidade vendida.
- Faturamento.
- Lucro bruto.
- Meta individual.
- Percentagem de cumprimento.

### Despesas
Registar:
- Data.
- Descrição.
- Categoria.
- Valor em Kz.
- Unidade.
- Responsável.
- Documento de referência.
- Observações.

As despesas deverão alimentar automaticamente os relatórios financeiros.

---

## 11. EXPORTAÇÃO E IMPRESSÃO DE RELATÓRIOS

Todos os relatórios devem permitir:

- Exportação para PDF.
- Exportação para Excel (.xlsx).
- Impressão directa.
- Consulta no próprio sistema.

Criar modelos de documentos profissionais, com:
- Logótipo da MBARAAYA.
- Nome da empresa.
- Identificação da unidade.
- Título do relatório.
- Período analisado.
- Data de emissão.
- Utilizador responsável.
- Tabelas organizadas.
- Totais e subtotais.
- Assinaturas, quando necessário.

Os documentos devem ter uma aparência semelhante aos mapas empresariais actualmente utilizados, preservando a sua organização funcional, mas com apresentação melhorada.

---

## 12. AUDITORIA E SEGURANÇA

Implementar:
- Histórico de operações.
- Registo de quem criou cada venda.
- Registo de quem alterou cada informação.
- Data e hora de cada operação.
- Registo de cancelamentos.
- Registo de ajustes de estoque.
- Controlo de permissões.
- Protecção contra duplicação de movimentos.

Uma venda confirmada não deverá ser simplesmente eliminada.

Correcções deverão ser feitas através de mecanismos de estorno ou anulação, com motivo obrigatório e registo de auditoria.

As movimentações de estoque devem manter um histórico imutável, permitindo reconstruir o saldo em qualquer data.

---

## 13. REQUISITOS NÃO FUNCIONAIS

O sistema deverá ser:

- Seguro.
- Rápido.
- Escalável.
- Responsivo.
- Intuitivo.
- Fácil de utilizar por funcionários sem conhecimentos avançados de informática.
- Preparado para crescimento da empresa.
- Capaz de suportar vários utilizadores simultaneamente.
- Capaz de suportar várias unidades com dados centralizados.

### Sincronização

Todas as unidades devem trabalhar sobre a mesma base de dados centralizada, com actualização dos dados entre os utilizadores.

Não criar três sistemas independentes.

Implementar mecanismos de controlo de concorrência para evitar que duas pessoas alterem simultaneamente o mesmo registo de forma inconsistente.

Prever backups automáticos e mecanismos de recuperação de dados.

---

## 14. MODELO DE DADOS E ARQUITECTURA

Desenvolver uma arquitectura organizada, modular e preparada para manutenção.

Entidades principais:

- User
- Role
- Permission
- Store / Unit
- Customer
- Supplier
- Employee
- Product
- ProductCategory
- Sale
- SaleItem
- Payment
- Stock
- StockMovement
- StockTransfer
- StockTransferItem
- Expense
- MonthlyGoal
- AuditLog

Estabelecer relacionamentos adequados entre as entidades.

Uma venda deverá possuir vários itens.

Um movimento de estoque deverá estar associado a um produto, quantidade, unidade, tipo de movimento e responsável.

Separar claramente:
- Dados comerciais.
- Dados financeiros.
- Dados de estoque.
- Dados de utilizadores.
- Dados de auditoria.

Utilizar transacções de base de dados para operações que afectem simultaneamente vendas, pagamentos e estoque.

---

## 15. REGRAS IMPORTANTES PARA O DESENVOLVIMENTO

1. Não implementar funcionalidades apenas visualmente. Todos os formulários, botões, filtros, tabelas e relatórios devem funcionar.

2. Não utilizar dados fictícios como se fossem dados reais da empresa.

3. Não criar relatórios preenchidos manualmente. Os relatórios devem consultar a base de dados.

4. Não duplicar informações entre unidades.

5. Não permitir que uma venda seja contabilizada duas vezes.

6. Não permitir que uma transferência seja contabilizada como venda.

7. Não confundir entradas de fornecedores com transferências internas.

8. Não confundir quantidade de produtos com valor financeiro.

9. Garantir que os totais apresentados nos relatórios correspondam aos movimentos registados.

10. Implementar filtros por unidade, período, produto, cliente e vendedor.

11. Utilizar a moeda Kz em todos os valores financeiros.

12. Utilizar datas no formato DD/MM/AAAA.

13. Garantir que os relatórios históricos não sejam alterados quando forem registadas novas operações.

14. Manter a aplicação preparada para adicionar futuramente outras lojas, armazéns e categorias de produtos.

---

## 16. FICHEIROS EXCEL DE REFERÊNCIA

Utilizar os dois ficheiros anexados como documentos de referência obrigatórios:

**Ficheiro 1: CONTROLO ENTRADAS E SAIDAS GERAL DEZEMBRO.xlsx**

Estudar a organização das folhas e os mapas diários.

Preservar a lógica de controlo por STOCK, TANDU-FARI e MADEIRA, incluindo:
- Modelos.
- Existente.
- Entradas.
- Saídas.
- Restante.
- Total.

**Ficheiro 2: MADEIRA DEZEMBRO.xlsx**

Estudar as folhas:
- Dashboard.
- Vendas.
- Estoque.
- Metas.
- Despesas.
- Vendedores.
- Relatório Mensal.
- Instruções.

Utilizar estas estruturas para compreender os indicadores, campos e relatórios actualmente utilizados.

Não copiar simplesmente o Excel para dentro de uma aplicação.

Transformar a lógica das planilhas num sistema de gestão automatizado.

Preservar os dados históricos que forem relevantes e estruturar um processo de importação de dados, com validação, detecção de duplicados e possibilidade de pré-visualização antes de confirmar a importação.

Não inventar informações que não estejam presentes nos documentos.

---

## 17. RESULTADO FINAL ESPERADO

Pretendo obter um sistema empresarial completo, profissional e funcional, denominado:

**MBARAAYA — SISTEMA DE GESTÃO INTELIGENTE**

O sistema deverá permitir que:

1. O funcionário da Tandu-Fari registe uma venda.
2. O funcionário da Madeira registe outra venda.
3. O responsável pelo Stock registe uma entrada ou transferência.
4. O sistema actualize automaticamente os estoques.
5. O sistema actualize automaticamente os mapas diários.
6. O sistema consolide as vendas das duas lojas.
7. O sistema produza os relatórios mensais.
8. A Direcção consulte o relatório geral da empresa.
9. Todos os dados permaneçam disponíveis para consultas futuras.

**A regra principal do projecto é: REGISTAR UMA VEZ, CONTROLAR AUTOMATICAMENTE E REPORTAR SEM RETRABALHO.**

---

## 18. ORIENTAÇÃO PARA A EXECUÇÃO

Antes de começar a desenvolver:

1. Analisa cuidadosamente os dois ficheiros Excel.
2. Identifica os campos, fórmulas, relações e regras de negócio.
3. Define a arquitectura da aplicação.
4. Define o modelo de dados.
5. Organiza os módulos e respectivas dependências.
6. Apresenta um plano de implementação.

Depois, desenvolve o sistema por módulos, começando pela estrutura central, autenticação, cadastros, unidades e estoque.

Em seguida, implementa vendas, pagamentos, relatórios e dashboard.

Não sacrifiques a consistência da base de dados para acelerar o desenvolvimento.

Não entregues apenas protótipos ou páginas estáticas. Implementa funcionalidades reais, validações, persistência e testes.

**O resultado deve ter qualidade de um software ERP comercial, com uma interface semelhante a uma aplicação empresarial desktop C#/.NET ou Java, e não a um simples website administrativo.**