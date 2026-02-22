#!/usr/bin/env bash
set -e
cd "$(dirname "$0")"
# Node + npm required
npm install
npm run dev
