# Температурные шкалы

![Test and deploy](https://github.com/qwerchik9/site-cicd/actions/workflows/deploy.yml/badge.svg)

Статический сайт с формулами перевода температур и конвертером °C / °F / K.

Сайт: https://qwerchik9.github.io/site-cicd/

Пайплайн GitHub Actions при каждом push в `main`:
1. job `test` запускает модульные тесты конвертера (`node --test`);
2. job `deploy` публикует сайт на GitHub Pages, только если тесты прошли.
