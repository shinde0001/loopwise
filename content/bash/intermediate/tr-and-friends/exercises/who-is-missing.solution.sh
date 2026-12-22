#!/bin/bash
sort > today.txt
sort members.txt > all.txt
comm -23 all.txt today.txt
