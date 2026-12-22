read -r wanted
layers=1
folds=0
while [[ $layers -lt $wanted ]]; do
    layers=$((layers * 2))
    folds=$((folds + 1))
done
echo "Folds: $folds, layers: $layers"
