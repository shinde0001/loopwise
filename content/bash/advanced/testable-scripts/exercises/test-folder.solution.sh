#!/bin/bash
cat > clean.sh <<'END'
#!/bin/bash
# Removes the temporary files of the library.
root=${ROOT:-$HOME}
rm -f "$root"/old/*.tmp
echo "cleaned"
END

# The test: a folder of its own, clean.sh run there, and what is left. Leave these lines as they are.
test_root=$(mktemp -d)
mkdir "$test_root/old"
touch "$test_root/old/a.tmp" "$test_root/old/my notes.tmp" "$test_root/old/report.txt"
ROOT=$test_root bash clean.sh
echo "left: $(ls "$test_root/old")"
echo "real old folder: $(ls old | wc -l) files"
