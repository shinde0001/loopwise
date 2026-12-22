#!/bin/bash
tar -czf shelf.tar.gz books
echo 'In the archive:'
tar -tzf shelf.tar.gz | sort
mkdir restore
tar -xzf shelf.tar.gz -C restore
echo 'Unpacked:'
ls restore/books
