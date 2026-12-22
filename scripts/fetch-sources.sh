#!/usr/bin/env bash
# Downloads the source texts used to build src/content/data/passages.json into .sources/
# (npm pack only downloads the tarball; no package code is installed or run).
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p .sources
fetch() { # fetch <npm package> <directory name>
  local dir=".sources/$2"
  if [ -d "$dir/package" ]; then echo "have $2"; return; fi
  mkdir -p "$dir"
  (cd "$dir" && npm pack "$1" --silent >/dev/null && tar xzf ./*.tgz && rm ./*.tgz)
  echo "fetched $2"
}
fetch hadith hadith
fetch @bible-help/get-bible-verses bsb
if [ ! -f .sources/pickthall/pg16955.txt ]; then
  mkdir -p .sources/pickthall
  curl -fsSL -o .sources/pickthall/pg16955.txt https://www.gutenberg.org/cache/epub/16955/pg16955.txt
  echo "fetched pickthall"
fi
if [ ! -f .sources/clearquran/clearquran-allah-edition.txt ]; then
  mkdir -p .sources/clearquran
  curl -fsSL -o .sources/clearquran/text.zip https://d.clearquran.com/text/clearquran-txt-allah-edition.zip
  unzip -qo .sources/clearquran/text.zip -d .sources/clearquran && rm .sources/clearquran/text.zip
  echo "fetched clearquran"
fi
