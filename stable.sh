#!/bin/bash
# замораживает текущую сборку как «стабильную» (папка stable/ в репозитории)
cd /home/claude/v10
# новая версия: счётчик патчей начинается с нуля (RBASE = текущий REV)
R=$(grep -o 'REV=[0-9]*' ver.js|cut -d= -f2); sed -i "s/RBASE=[0-9]*/RBASE=$R/" ver.js ver.stable.js
STABLE=1 bash build.sh
D=${1:-/home/claude/progress-app}/stable
mkdir -p "$D"
sed -e 's#href="manifest.webmanifest#href="../manifest.webmanifest#' -e 's#href="icon-512.png#href="../icon-512.png#' -e 's#href="icon-180.png#href="../icon-180.png#' index.html > "$D/index.html"
cp version.json "$D/version.json"
sed -e "s#'manifest.webmanifest'#'../manifest.webmanifest'#" -e "s#'icon-180.png'#'../icon-180.png'#g" -e "s#'icon-512.png'#'../icon-512.png'#g" sw.js > "$D/sw.js"

cd /home/claude/v10 && bash build.sh
