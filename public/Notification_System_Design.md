# Stage 1

## Priority Calculation

Placement = 3
Result = 2
Event = 1

Priority Score = Weight + Recency

## Approach

1. Fetch notifications from API
2. Assign weights based on notification type
3. Sort by priority score
4. Return top 10 notifications

## Time Complexity

O(n log n)

## Maintaining Top 10 Efficiently

In production, a Min Heap of size 10 can be used.
Current implementation uses sorting because dataset size is small.

## Folder Structure

api/
hooks/
middleware/
pages/
services/
utils/