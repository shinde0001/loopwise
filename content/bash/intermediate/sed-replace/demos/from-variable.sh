#!/bin/bash
old='and'
new='&'
echo 'Bread and Salt' | sed "s/$old/$new/"
new='\&'
echo 'Bread and Salt' | sed "s/$old/$new/"
