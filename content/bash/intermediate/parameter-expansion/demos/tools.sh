#!/bin/bash
path="old/report-2024.txt"
basename "$path"
dirname "$path"
echo "${path##*/}"
echo "${path%/*}"
