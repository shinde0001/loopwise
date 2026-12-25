#!/bin/bash
# The states that systemctl would report at Station. Loopwise has no systemd.
printf '%s\n' 'backup.timer active' 'report.timer inactive' 'printer.service failed' > units.txt
# is_active UNIT: plays systemctl is-active. Prints the state; status 0 only for active.
is_active() {
  local state
  state=$(awk -v u="$1" '$1 == u { print $2 }' units.txt)
  echo "${state:-inactive}"
  [[ $state == active ]]
}
for unit in backup.timer report.timer printer.service; do
  if state=$(is_active "$unit"); then
    echo "ok $unit"
  else
    echo "PROBLEM $unit is $state"
  fi
done
