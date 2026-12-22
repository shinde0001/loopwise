#!/bin/bash
cat > old.txt <<'END'
Amara;harbour;2024-01-09
Luis;harbour;2023-06-30
Nadia;harbour;2021-03-14
Owen;harbour;2022-11-02
END
cat > new.txt <<'END'
Amara;harbour;2024-01-09
Luis;hill;2023-06-30
Nadia;harbour;2021-03-14
Owen;harbour;2022-11-02
Petra;harbour;2025-02-17
END
diff -q old.txt old.txt
echo "status $?"
diff -q old.txt new.txt
echo "status $?"
diff -q old.txt lost.txt
echo "status $?"
