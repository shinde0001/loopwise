#!/bin/bash
printf 'Amara\nLuis\nChen\n' | xargs echo 'cards for:'
printf 'Amara\nLuis\nChen\n' | xargs -n 1 echo 'card for:'
printf 'Amara\nLuis\nChen\n' | xargs -n 2 echo 'pair:'
