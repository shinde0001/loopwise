#!/bin/bash
tar -czf a.tar.gz books logs
tar -tzf a.tar.gz | sort
