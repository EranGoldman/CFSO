# frozen_string_literal: true

source "https://rubygems.org"

# Local preview: Jekyll 4.x (`~> 4.3` means >= 4.3 and < 5.0).
# The GitHub Actions workflow does not install this file. See the note at
# the top of .github/workflows/pages.yml and of the scaffold script.
gem "jekyll", "~> 4.3"

group :jekyll_plugins do
  gem "jekyll-feed", "~> 0.17"
  gem "jekyll-seo-tag", "~> 2.8"
  gem "jekyll-sitemap", "~> 1.4"
end

# Ruby 3 dropped webrick from the default gems. `jekyll serve` needs it.
# It is not a Jekyll plugin and it is not used by the Pages build.
gem "webrick", "~> 1.8"

# The next gems match the Gemfile that `jekyll new` writes so Windows and
# JRuby can run `jekyll serve`. They are not Pages plugins.
platforms :mingw, :x64_mingw, :mswin, :jruby do
  gem "tzinfo", ">= 1", "< 3"
  gem "tzinfo-data"
end

gem "wdm", "~> 0.1", :platforms => [:mingw, :x64_mingw, :mswin]
gem "http_parser.rb", "~> 0.6.0", :platforms => [:jruby]
