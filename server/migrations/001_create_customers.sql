CREATE TABLE customers (
  id       uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name     text NOT NULL CHECK (char_length(btrim(name)) >=2),
  phone    text NOT NULL,
  email    text NOT NULL DEFAULT '',
  kra_pin  text NOT NULL DEFAULT ''

CHECK (kra_pin ='' OR kra_pin ~ '^[AP][0-9]{9}[A-Z]$'),
  created_at timestamptz NOT NULL DEFAULT now()
           );