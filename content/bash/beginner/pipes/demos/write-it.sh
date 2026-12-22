#!/bin/bash
grep login logs/access.log | cut -d ' ' -f 4
