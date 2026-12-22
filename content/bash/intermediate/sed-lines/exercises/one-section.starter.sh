#!/bin/bash
# Settings arrive on standard input, in blocks such as [hill].
# Print the settings of the block [hill], without the line [hill].

sed -n '/hill/p'
