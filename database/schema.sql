-- =============================================================================
-- MBARAYA COMÉRCIO E SERVIÇOS, LDA
-- Schema PostgreSQL (Banco: mbaraya)
-- Mapeado integralmente a partir das planilhas em assets/docs/
-- =============================================================================

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 1. Unidades de negócio (STOCK central, TANDU-FAR, MADEIRA)
CREATE TABLE IF NOT EXISTS units (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    code            VARCHAR(30) NOT NULL UNIQUE,
    name            VARCHAR(100) NOT NULL,
    is_sales_unit   BOOLEAN NOT NULL DEFAULT TRUE,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. Catálogo de modelos (33 motorizadas + 10 motores)
CREATE TABLE IF NOT EXISTS product_models (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    code            VARCHAR(60) NOT NULL UNIQUE,
    name            VARCHAR(100) NOT NULL,
    category        VARCHAR(20) NOT NULL CHECK (category IN ('MOTORIZADA', 'MOTOR')),
    display_order   INTEGER NOT NULL,
    unit_number     INTEGER,
    default_cost_kz NUMERIC(15, 2) NOT NULL DEFAULT 0,
    default_price_kz NUMERIC(15, 2) NOT NULL DEFAULT 0,
    active          BOOLEAN NOT NULL DEFAULT TRUE,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. Vendedores por unidade
CREATE TABLE IF NOT EXISTS sellers (
    id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    unit_id             UUID NOT NULL REFERENCES units(id) ON DELETE CASCADE,
    name                VARCHAR(120) NOT NULL,
    monthly_goal_units  INTEGER NOT NULL DEFAULT 0,
    active              BOOLEAN NOT NULL DEFAULT TRUE,
    created_at          TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE (unit_id, name)
);

-- 4. Registo de Vendas (aba Vendas em MADEIRA/TANDU-FAR DEZEMBRO.xlsx)
CREATE TABLE IF NOT EXISTS sales (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    unit_id         UUID NOT NULL REFERENCES units(id) ON DELETE RESTRICT,
    sale_date       DATE NOT NULL,
    customer_name   VARCHAR(200) NOT NULL,
    model_id        UUID REFERENCES product_models(id) ON DELETE SET NULL,
    model_name      VARCHAR(100) NOT NULL,
    quantity        INTEGER NOT NULL CHECK (quantity > 0),
    unit_cost_kz    NUMERIC(15, 2) NOT NULL DEFAULT 0,
    total_sale_kz   NUMERIC(15, 2) NOT NULL DEFAULT 0,
    gross_profit_kz NUMERIC(15, 2) GENERATED ALWAYS AS (total_sale_kz - (quantity * unit_cost_kz)) STORED,
    payment_status  VARCHAR(20) CHECK (payment_status IN ('Pago', 'Pendente', 'Parcial')),
    seller_id       UUID REFERENCES sellers(id) ON DELETE SET NULL,
    seller_name     VARCHAR(120),
    notes           TEXT,
    highlight_row   BOOLEAN NOT NULL DEFAULT FALSE,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_sales_unit_date ON sales(unit_id, sale_date);
CREATE INDEX IF NOT EXISTS idx_sales_seller ON sales(seller_name);

-- 5. Controlo de Estoque por Chassis (aba Estoque)
CREATE TABLE IF NOT EXISTS inventory_items (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    unit_id         UUID NOT NULL REFERENCES units(id) ON DELETE RESTRICT,
    model_id        UUID REFERENCES product_models(id) ON DELETE SET NULL,
    model_name      VARCHAR(100) NOT NULL,
    chassis         VARCHAR(120) NOT NULL,
    entry_date      DATE NOT NULL,
    supplier        VARCHAR(150),
    unit_cost_kz    NUMERIC(15, 2) NOT NULL DEFAULT 0,
    sale_price_kz   NUMERIC(15, 2) NOT NULL DEFAULT 0,
    status          VARCHAR(20) NOT NULL DEFAULT 'Disponível'
                    CHECK (status IN ('Disponível', 'Vendido', 'Reservado', 'Em oficina')),
    notes           TEXT,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE (unit_id, chassis)
);

CREATE INDEX IF NOT EXISTS idx_inventory_unit_status ON inventory_items(unit_id, status);

-- 6. Metas Mensais (aba Metas)
CREATE TABLE IF NOT EXISTS monthly_goals (
    id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    unit_id             UUID NOT NULL REFERENCES units(id) ON DELETE CASCADE,
    year                INTEGER NOT NULL CHECK (year >= 2000 AND year <= 2100),
    month               INTEGER NOT NULL CHECK (month >= 1 AND month <= 12),
    goal_units          INTEGER NOT NULL DEFAULT 0,
    goal_revenue_kz     NUMERIC(15, 2) NOT NULL DEFAULT 0,
    created_at          TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE (unit_id, year, month)
);

-- 7. Despesas Operacionais (aba Despesas — suporta layout com e sem Categoria)
CREATE TABLE IF NOT EXISTS expenses (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    unit_id         UUID NOT NULL REFERENCES units(id) ON DELETE RESTRICT,
    expense_date    DATE NOT NULL,
    category        VARCHAR(100),
    description     VARCHAR(255) NOT NULL,
    amount_kz       NUMERIC(15, 2) NOT NULL DEFAULT 0,
    responsible     VARCHAR(120),
    notes           TEXT,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_expenses_unit_date ON expenses(unit_id, expense_date);

-- 8. Movimentos Diários de Entradas e Saídas (CONTROLO ENTRADAS E SAIDAS GERAL)
CREATE TABLE IF NOT EXISTS daily_stock_movements (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    movement_date   DATE NOT NULL,
    unit_id         UUID NOT NULL REFERENCES units(id) ON DELETE RESTRICT,
    model_id        UUID NOT NULL REFERENCES product_models(id) ON DELETE RESTRICT,
    existing_qty    INTEGER NOT NULL DEFAULT 0,
    in_qty          INTEGER NOT NULL DEFAULT 0,
    out_qty         INTEGER NOT NULL DEFAULT 0,
    remaining_qty   INTEGER GENERATED ALWAYS AS (existing_qty + in_qty - out_qty) STORED,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE (movement_date, unit_id, model_id)
);

CREATE INDEX IF NOT EXISTS idx_daily_stock_date ON daily_stock_movements(movement_date);

-- 9. Cabeçalho e linhas do Relatório Mensal (RELATÓRIO MENSAL MADEIRA / TANDU-FAR)
CREATE TABLE IF NOT EXISTS monthly_reports (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    unit_id         UUID NOT NULL REFERENCES units(id) ON DELETE RESTRICT,
    year            INTEGER NOT NULL,
    month           INTEGER NOT NULL CHECK (month >= 1 AND month <= 12),
    period_label    VARCHAR(40) NOT NULL,
    title           VARCHAR(160) NOT NULL DEFAULT 'RELATÓRIO MENSAL',
    subtitle        VARCHAR(160) NOT NULL DEFAULT 'VENDA DE MOTORIZADA E MOTOR',
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE (unit_id, year, month)
);

CREATE TABLE IF NOT EXISTS monthly_report_days (
    id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    report_id           UUID NOT NULL REFERENCES monthly_reports(id) ON DELETE CASCADE,
    week_index          INTEGER NOT NULL CHECK (week_index >= 1 AND week_index <= 5),
    day_order           INTEGER NOT NULL,
    day_number          INTEGER NOT NULL CHECK (day_number >= 1 AND day_number <= 31),
    motorcycles_sold    INTEGER NOT NULL DEFAULT 0,
    motors_sold         INTEGER NOT NULL DEFAULT 0,
    revenue_kz          NUMERIC(15, 2) NOT NULL DEFAULT 0,
    profit_kz           NUMERIC(15, 2) NOT NULL DEFAULT 0,
    expenses_kz         NUMERIC(15, 2) NOT NULL DEFAULT 0,
    remaining_profit_kz NUMERIC(15, 2) GENERATED ALWAYS AS (profit_kz - expenses_kz) STORED,
    UNIQUE (report_id, week_index, day_order)
);
