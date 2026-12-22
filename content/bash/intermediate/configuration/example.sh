#!/bin/bash
printf 'days=21\nbranch=Hill\n' > library.conf
days=14
branch=Harbour
while IFS='=' read -r key value; do
  case $key in
    days) days=$value ;;
    branch) branch=$value ;;
  esac
done < library.conf
days=${LIB_DAYS:-$days}
echo "$branch lends for $days days"
