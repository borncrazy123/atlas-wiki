# bubble_sort

`bubble_sort.py` 演示了带提前终止优化的冒泡排序。

## bubble_sort

```python
def bubble_sort(values: list[int]) -> list[int]: ...
```

使用冒泡排序算法，返回 `values` 的一份排序后的副本，不修改调用方传入的原始数据。

### 算法思路

1. 每一轮把当前未排序区间中的最大元素「冒」到区间末尾；
2. 每轮结束后未排序区间的右边界 `end` 逐渐减小；
3. 如果某一轮没有发生任何交换，说明列表已经有序，提前结束。

### 示例

```python
from bubble_sort import bubble_sort

bubble_sort([64, 34, 25, 12, 22, 11, 90])
# [11, 12, 22, 25, 34, 64, 90]
```

### 复杂度

| 指标 | 复杂度 |
| --- | --- |
| 最好情况（已有序） | O(n) |
| 平均 / 最坏情况 | O(n²) |
| 空间复杂度 | O(n)（返回副本） |
