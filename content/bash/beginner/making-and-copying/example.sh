# A safe place for copies, before anything changes
mkdir -p backup/lists
cp loans.csv backup/lists
cp members.txt backup/members-old.txt
cp -r books backup
touch backup/done.txt
mv welcome.txt hello.txt
ls -F backup
ls
