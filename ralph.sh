#!/bin/bash

kiro-cli chat --no-interactive --trust-all-tools \
  "Read docs/issues/ and docs/prd/ to find the next incomplete issue (status: ready-for-agent). Implement it. Commit your changes. Mark the issue as done. ONLY DO ONE ISSUE AT A TIME."
