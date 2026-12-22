#!/bin/bash
folder=""
echo "Cleaning up"
rm -rf "${folder:?no folder given}/copies"
echo "This line never runs"
