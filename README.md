<img src="logo.svg" width="180px" align="right"/>

# FlexVer

This fork of [FlexVer](https://git.sleeping.town/exa/FlexVer) fixes a comparison
cycle in the eight implementations in this repository.

At the first differing component, a pre-release sorts before the end of a
version, which sorts before ordinary text and numbers. For example, sorting
these three versions now gives the same result for every input order.

```text
1.2-beta < 1.2 < 1.2 Fix
```

See the [comparison rules](SPEC.md#comparison) and [shared tests](test/test_vectors.txt).
To use the Python fix, install this checkout with `python -m pip install .`
or copy [flexver.py](python/flexver.py).
