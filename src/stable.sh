#!/bin/bash
# замораживает текущую сборку как «стабильную» (папка stable/ в репозитории)
cd /home/claude/v10 && bash build.sh
D=${1:-/home/claude/progress-app}/stable
mkdir -p "$D"
sed -e 's#href="manifest.webmanifest#href="../manifest.webmanifest#' -e 's#href="icon-512.png#href="../icon-512.png#' -e 's#href="icon-180.png#href="../icon-180.png#' index.html > "$D/index.html"
cp version.json "$D/version.json"
sed -e "s#'manifest.webmanifest'#'../manifest.webmanifest'#" -e "s#'icon-180.png'#'../icon-180.png'#g" -e "s#'icon-512.png'#'../icon-512.png'#g" sw.js > "$D/sw.js"
