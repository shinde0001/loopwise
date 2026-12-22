cat > library.conf <<'END'
branch=Hill
days=21
END

days=14
while IFS='=' read -r key value; do
  case $key in
    days) days=$value ;;
  esac
done < library.conf
echo "days: $days"
