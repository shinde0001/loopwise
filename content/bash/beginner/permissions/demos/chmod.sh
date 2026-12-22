cp members.txt list.txt
ls -l list.txt | cut -c1-10
chmod go-rw list.txt
ls -l list.txt | cut -c1-10
chmod u-w list.txt
ls -l list.txt | cut -c1-10
chmod 644 list.txt
ls -l list.txt | cut -c1-10
