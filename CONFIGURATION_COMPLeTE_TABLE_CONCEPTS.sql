-- ==========================================
-- CONFIGURATION COMPLÈTE TABLE CONCEPTS
-- ==========================================

-- 1. S'assurer que la table existe avec la bonne structure
CREATE TABLE IF NOT EXISTS concepts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz DEFAULT now(),
  title text NOT NULL,
  description text,
  is_published boolean DEFAULT false,
  author_id uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  tags text[]
);

-- 2. Activer Row Level Security
ALTER TABLE concepts ENABLE ROW LEVEL SECURITY;

-- 3. Supprimer les anciennes policies (si elles existent)
DROP POLICY IF EXISTS "Allow public read published concepts" ON concepts;
DROP POLICY IF EXISTS "Allow authenticated full access" ON concepts;

-- 4. Créer la policy de lecture publique
CREATE POLICY "Allow public read published concepts"
ON concepts
FOR SELECT
TO public
USING (is_published = true);

-- 5. Créer la policy d'accès complet pour authentifiés
CREATE POLICY "Allow authenticated full access"
ON concepts
FOR ALL
TO authenticated
USING (true)
WITH CHECK (true);

-- 6. Vérification : Afficher la structure finale
SELECT 
  column_name,
  data_type,
  is_nullable,
  column_default
FROM information_schema.columns 
WHERE table_name = 'concepts'
ORDER BY ordinal_position;

-- 7. Vérification : Afficher les policies actives
SELECT 
  schemaname,
  tablename,
  policyname,
  permissive,
  roles,
  cmd
FROM pg_policies
WHERE tablename = 'concepts';
