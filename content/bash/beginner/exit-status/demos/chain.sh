#!/bin/bash
mkdir -p backup && cp members.txt backup/ && echo "members saved"
cp ghost.txt backup/ && echo "ghost saved"
cp ghost.txt backup/ || echo "could not save ghost.txt"
