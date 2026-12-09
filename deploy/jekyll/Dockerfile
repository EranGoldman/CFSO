FROM ruby:3.3-slim

RUN apt-get update \
    && apt-get install -y --no-install-recommends python3 build-essential \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /opt/jekyll
COPY Gemfile /opt/jekyll/Gemfile
RUN bundle install

COPY deploy/jekyll/entrypoint.sh /entrypoint.sh
RUN chmod 0755 /entrypoint.sh

ENTRYPOINT ["/entrypoint.sh"]
