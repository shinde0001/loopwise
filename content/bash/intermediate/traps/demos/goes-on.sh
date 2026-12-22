#!/bin/bash
trap 'echo "I heard INT"' INT
kill -INT $$
echo "and I go on"
