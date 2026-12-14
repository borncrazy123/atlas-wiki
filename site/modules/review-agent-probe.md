# review_agent_probe

`review_agent_probe.py` 是用于演练 Pull Request 评审检查的示例脚本。

## build_report

```python
def build_report(records: list[dict], labels: Optional[list[str]] = None) -> dict: ...
```

根据调用方提交的 `records` 生成报告：

- 收集 `labels` 参数中的标签以及每条记录里的 `label` 字段
- 解析最后一条记录的 `metadata`（JSON 字符串），解析失败时回退为空字典
- 返回 `labels`、`metadata` 与记录总数 `count`

## average_label_length

```python
def average_label_length(labels: list[str]) -> float: ...
```

返回标签的平均长度，空列表返回 `0.0`。

## save_report

```python
def save_report(report: dict, destination: str) -> bool: ...
```

将报告以 JSON 格式写入 `destination`，成功返回 `True`。

## 示例

```python
from review_agent_probe import build_report

report = build_report([{"label": "demo", "metadata": "{}"}])
print(report)
```
