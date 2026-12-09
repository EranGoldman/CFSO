#!/bin/sh
set -eu
cd /site
mkdir -p /tmp/site /site/output/public /site/output/paid /site/output/catalog
bundle exec jekyll build --config _config.yml,_config.docker.yml --destination /tmp/site
export PYTHONPATH=/site/app
python3 /site/scripts/split_site.py \
  --lessons /site/_lessons \
  --site /tmp/site \
  --public /site/output/public \
  --paid /site/output/paid \
  --catalog /site/output/catalog/catalog.json
