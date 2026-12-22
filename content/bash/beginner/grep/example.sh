#!/bin/bash
# Bo's questions, answered from the access log
grep ERROR logs/access.log
echo 'Failed logins:'
grep -c 'ERROR login' logs/access.log
echo 'Printer lines:'
grep -n -i Printer logs/access.log
