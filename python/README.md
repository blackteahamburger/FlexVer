# FlexVer Python
A Python implementation of FlexVer

## Installation
To install this fork, run `python -m pip install .` from the repository root.
Alternatively, you can directly copy [flexver.py](./flexver.py) into your project.

## Usage
This implementation provides the `FlexVer` class, which implements total ordering; and a `compare(str, str): int` function, for more direct comparisons.

```python
FlexVer("1.0.0") < FlexVer("1.0.1")
# or
compare("1.0.0", "1.0.1") == -1
```
