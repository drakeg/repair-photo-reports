CREATE TABLE IF NOT EXISTS shops (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 name text NOT NULL CHECK (length(trim(name)) BETWEEN 1 AND 200),
 created_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS shop_memberships (
 shop_id uuid NOT NULL REFERENCES shops(id),
 user_id text NOT NULL REFERENCES "user"(id),
 role text NOT NULL CHECK (role IN ('owner','admin','technician')),
 permissions text[] NOT NULL DEFAULT '{}',
 PRIMARY KEY (shop_id,user_id)
);
CREATE UNIQUE INDEX IF NOT EXISTS one_owner_per_shop ON shop_memberships(shop_id) WHERE role='owner';
CREATE TABLE IF NOT EXISTS repair_jobs (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 shop_id uuid NOT NULL REFERENCES shops(id),
 title text NOT NULL CHECK (length(trim(title)) BETWEEN 1 AND 200),
 vehicle_type text NOT NULL CHECK (vehicle_type IN ('rv','auto','diesel')),
 vehicle_details jsonb NOT NULL DEFAULT '{}',
 status text NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','submitted','published')),
 created_at timestamptz NOT NULL DEFAULT now(),
 UNIQUE(shop_id,id)
);
CREATE TABLE IF NOT EXISTS job_assignments (
 shop_id uuid NOT NULL,
 job_id uuid NOT NULL,
 user_id text NOT NULL,
 PRIMARY KEY(shop_id,job_id,user_id),
 FOREIGN KEY(shop_id,job_id) REFERENCES repair_jobs(shop_id,id),
 FOREIGN KEY(shop_id,user_id) REFERENCES shop_memberships(shop_id,user_id)
);
