# Join members.txt, lost.txt and todo.txt.
# The text goes into all.txt, the error message into problems.txt.
cat members.txt lost.txt todo.txt > all.txt 2> problems.txt
wc -l < all.txt
wc -l < problems.txt
