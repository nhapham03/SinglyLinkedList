# Health Record Palindrome Checker

Checks whether a patient's health metrics (stored as a singly linked list) form a symmetrical pattern — meaning the sequence reads the same forwards and backwards.

## How it works

Each node in the linked list holds one health metric value (e.g. blood sugar level). The function `isHealthRecordSymmetric` collects all values into an array, then uses two pointers walking inward from both ends to check if the sequence is a palindrome.

## Run it

```bash
node healthRecord.js
```

## Complexity

|       |      |
| ----- | ---- |
| Time  | O(n) |
| Space | O(n) |
