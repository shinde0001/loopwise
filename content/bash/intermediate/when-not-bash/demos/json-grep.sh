#!/bin/bash
cat > a.json <<'END'
{"title": "Water", "note": "title page torn"}
END
cat > b.json <<'END'
{
  "title":
    "Water"
}
END
echo 'grep on the first file:'
grep -c title a.json
echo 'the title line of the second:'
grep title b.json
echo 'jq on the second:'
jq -r .title b.json
