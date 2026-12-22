#!/bin/bash
echo '/home/student/old/notes.tmp' | sed 's/\/old\//\/archive\//'
echo '/home/student/old/notes.tmp' | sed 's|/old/|/archive/|'
