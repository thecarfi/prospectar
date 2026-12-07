-- Migration 020: quantidade de volumes na cotação

ALTER TABLE cotacoes
    ADD COLUMN IF NOT EXISTS quantidade_volume INTEGER NOT NULL DEFAULT 1;

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1
          FROM pg_constraint
         WHERE conname = 'cotacoes_quantidade_volume_check'
    ) THEN
        ALTER TABLE cotacoes
            ADD CONSTRAINT cotacoes_quantidade_volume_check
            CHECK (quantidade_volume > 0);
    END IF;
END $$;
