#!/bin/bash
mkdir -p models/run-01 models/run-02 models/run-03
echo "min=2" > models/run-01/settings.txt
echo "min=1" > models/run-02/settings.txt
echo "min=3" > models/run-03/settings.txt
ln -s run-01 models/current
echo "current points to: $(readlink models/current)"
cat models/current/settings.txt
ln -sfn run-02 models/current
echo "after ln -sfn: $(readlink models/current), settings: $(cat models/current/settings.txt)"
echo "--- without -n, ln goes INTO the folder that the link points to"
ln -sf run-03 models/current
echo "current still points to: $(readlink models/current)"
echo "inside run-02 there is now: $(ls models/run-02 | sort | tr '\n' ' ')"
