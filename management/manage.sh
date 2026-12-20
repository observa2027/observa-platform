#!/bin/bash

# ==========================================
# OBSERVA - Portfolio Development Setup
# ==========================================

PROJECT_ROOT="/e/observa-org/observa-platform"

echo "Setting up Observa portfolio directories..."

cd "$PROJECT_ROOT" || exit 1

mkdir -p \
  src/assets/images \
  src/components/Header \
  src/components/Footer \
  src/components/Layout \
  src/config \
  src/pages/Home \
  src/pages/Products \
  src/pages/ProductDetails \
  src/pages/Documentation \
  src/pages/About \
  src/pages/Contact

echo "Directory structure created successfully."

echo "Current source structure:"
find src -type d | sort
