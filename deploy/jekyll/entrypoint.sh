#!/bin/sh
set -eu
cd /site
mkdir -p /tmp/site /output/public /output/paid /output/catalog
bundle exec jekyll build --config _config.yml,_config.docker.yml --destination /tmp/site
export PYTHONPATH=/site/app
python3 /site/scripts/split_site.py \
  --lessons /site/_lessons \
  --site /tmp/site \
  --public /output/public \
  --paid /output/paid \
  --catalog /output/catalog/catalog.json
