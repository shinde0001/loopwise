#!/bin/bash
# A welcome card. The member's name is written in one place only.
member="Amara"
shelf="books"
echo "Welcome, $member!"
echo "Your card is ready, $member."
cat "$shelf/science.txt"
echo "Ask at the desk for ${member}s_list.txt"
