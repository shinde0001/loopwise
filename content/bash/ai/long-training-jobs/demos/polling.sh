#!/bin/bash
cat > smalltrain.sh <<'END'
#!/bin/bash
sleep 0.3
echo "epoch 1 loss 41.000"
END
bash smalltrain.sh > train.log 2>&1 &
pid=$!
while kill -0 "$pid" 2>/dev/null; do
  sleep 0.05
done
echo "the job is not running any more"
wait "$pid"
echo "status $?, log: $(cat train.log)"
