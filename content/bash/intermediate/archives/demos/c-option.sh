#!/bin/bash
tar -czf a.tar.gz -C books .
tar -tzf a.tar.gz | sort
mkdir restore
tar -xzf a.tar.gz -C restore
echo 'In restore:'
ls restore
