echo 'TOKEN=example-not-real' > secrets.conf
chmod 600 secrets.conf
stat -c '%A %n' secrets.conf
