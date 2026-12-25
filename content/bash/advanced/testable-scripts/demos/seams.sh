#!/bin/bash
cat > clean.sh <<'END'
#!/bin/bash
root=${ROOT:-/srv/library}
rm -f "$root"/old/*.tmp
echo "cleaned $root/old"
END

test_root=$(mktemp -d)
mkdir "$test_root/old"
touch "$test_root/old/a.tmp" "$test_root/old/keep.txt"
ROOT=$test_root bash clean.sh > /dev/null
echo "left in the test folder: $(ls "$test_root/old")"
echo "the real old folder still has $(ls old | wc -l) files"
rm -r "$test_root"
