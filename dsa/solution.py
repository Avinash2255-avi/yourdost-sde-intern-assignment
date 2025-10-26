from typing import List

def second_largest_unique(nums: List[int]) -> int:
    if not nums:
        return -1
    unique = set(nums)
    if len(unique) < 2:
        return -1
    
    first = second = None
    for x in unique:
        if first is None or x > first:
            second = first
            first = x
        elif second is None or x > second:
            second = x
    return second if second is not None else -1


if __name__ == "__main__":
    tests = [
        ([3, 5, 2, 5, 6, 6, 1], 5),
        ([7, 7, 7], -1),
        ([1], -1),
        ([2, 3], 2),
        ([5, 1, 4, 4, 3], 4)
    ]
    for arr, expected in tests:
        out = second_largest_unique(arr)
        print(f"input: {arr} -> output: {out} (expected: {expected})")
