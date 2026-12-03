-- ── PRODUCT REVIEWS ─────────────────────────────────────────
-- Run this in Supabase SQL Editor → Dashboard → SQL Editor

CREATE TABLE IF NOT EXISTS reviews (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id  UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  name        TEXT NOT NULL,
  rating      INTEGER NOT NULL CHECK (rating BETWEEN 1 AND 5),
  text        TEXT NOT NULL,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_reviews_product_id ON reviews(product_id);
CREATE INDEX IF NOT EXISTS idx_reviews_created_at ON reviews(created_at DESC);

ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;

-- Anyone can read reviews
CREATE POLICY "Public can read reviews"
  ON reviews FOR SELECT
  USING (TRUE);

-- Anyone can submit a review
CREATE POLICY "Anyone can submit a review"
  ON reviews FOR INSERT
  WITH CHECK (TRUE);

-- Only admin (service role) can delete reviews
-- DELETE has no policy = only service role key can delete
