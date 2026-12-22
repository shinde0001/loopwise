#!/bin/bash
echo 'art, party, Bart' | sed 's/art/music/g'
echo 'art, party, Bart' | sed 's/\bart\b/music/g'
