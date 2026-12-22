#!/bin/bash
echo "INFO: first" | tee -a job.log
echo "INFO: second" | tee -a job.log
echo "--- in the file:"
cat job.log
