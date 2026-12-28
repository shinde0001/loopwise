#!/bin/bash
cat > smalltrain.sh <<'END'
#!/bin/bash
[[ $1 =~ ^[0-9]+$ ]] || { echo "smalltrain: the number of epochs must be a whole number" >&2; exit 2; }
echo "epoch 1 loss 41.000"
END
bash smalltrain.sh three > one.log 2>&1 &
pid=$!
wait "$pid"
echo "the job ended with status $?"
cat one.log
bash smalltrain.sh 3 > two.log 2>&1 &
wait $!
echo "the second job ended with status $?"
