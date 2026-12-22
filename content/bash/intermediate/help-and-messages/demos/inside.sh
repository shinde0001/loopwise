file=gone.txt
if [[ -f $file ]]; then
  echo "found"
  status=0
else
  echo "no file $file" >&2
  status=1
fi
echo "status would be $status"
