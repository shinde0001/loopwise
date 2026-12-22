#!/bin/bash
printf 'one two\nthree\n' | xargs -n 1 echo 'got:'
