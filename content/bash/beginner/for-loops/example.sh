# A spare copy of every list of books
mkdir spare
for f in books/*.txt
do
    cp "$f" spare
    echo "copied $f"
done
echo "Finished"
ls spare
