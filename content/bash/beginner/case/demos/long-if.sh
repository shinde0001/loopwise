#!/bin/bash
word="todo"
if [[ $word = members ]]; then echo "count members"
elif [[ $word = todo ]]; then echo "show the list"
elif [[ $word = door ]]; then echo "show the door log"
elif [[ $word = books ]]; then echo "show the books"
else echo "unknown"
fi
