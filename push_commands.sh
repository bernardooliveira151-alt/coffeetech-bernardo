#!/bin/sh
git init
git add .
git commit -m "Primeiro commit do projeto CoffeeTech"
git branch -M main
git remote add origin https://github.com/bernardo-oliveira151/coffeetech-bernardo.git
git push -u origin main
