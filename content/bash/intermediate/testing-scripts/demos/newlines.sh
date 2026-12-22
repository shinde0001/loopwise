#!/bin/bash
one=$(printf 'Water\n')
three=$(printf 'Water\n\n\n')
if [[ $one == "$three" ]]; then echo 'equal'; else echo 'different'; fi
