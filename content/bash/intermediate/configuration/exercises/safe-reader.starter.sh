# The settings file arrives on standard input
cat > library.conf

branch=Harbour
days=14
source ./library.conf
echo "$branch $days"
