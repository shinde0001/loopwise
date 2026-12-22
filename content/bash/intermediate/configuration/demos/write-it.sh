cat > library.conf <<'END'
branch=Hill
limit=3
END
branch=Harbour
limit=5
while IFS='=' read -r key value; do
  case $key in
    branch) branch=$value ;;
    limit) limit=$value ;;
  esac
done < library.conf
echo "$branch: at most $limit books"
