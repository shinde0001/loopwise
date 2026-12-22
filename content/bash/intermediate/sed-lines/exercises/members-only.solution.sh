#!/bin/bash
sed -e '/^#/d' -e '/^ *$/d' -e '/^name;/d' -e '/^total;/d'
