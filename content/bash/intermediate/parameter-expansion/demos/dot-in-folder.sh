#!/bin/bash
path="hill.2/readme"
echo "${path%.*}"
name="${path##*/}"
echo "${name%.*}"
