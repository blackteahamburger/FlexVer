function(a, b) {
	var rank = { prerelease: -1, "null": 0, text: 1, numeric: 1 };

	function removeLeadingZeroes(c) {
		var i = 0;
		while (i < c.length - 1 && c[i] == 48) i++;
		return c.slice(i);
	}

	function compare(a, b) {
		var order = rank[a._type] - rank[b._type];
		if (order != 0) return order;
		if (a._type == "null") return 0;

		if (a._type == "numeric" && b._type == "numeric") {
			a = removeLeadingZeroes(a);
			b = removeLeadingZeroes(b);
			if (a.length != b.length) return a.length - b.length;
		}

		for (var i = 0; i < Math.min(a.length, b.length); i++) {
			if (a[i] != b[i]) return a[i] - b[i];
		}
		return a.length - b.length;
	}

	function decompose(str) {
		function isAsciiDigit(c) {
			return c >= 48 && c <= 57;
		}
		function isLowSurrogate(c) {
			return c >= 0xDC00 && c <= 0xDFFF;
		}
		function isHighSurrogate(c) {
			return c >= 0xD800 && c <= 0xDBFF;
		}

		function createComponent(number, s) {
			s = s.slice();
			if (number) {
				s._type = "numeric";
			} else if (s.length > 1 && s[0] == 45) {
				s._type = "prerelease";
			} else {
				s._type = "text";
			}
			return s;
		}

		if (str.length == 0) return [];
		var lastWasNumber = isAsciiDigit(str.codePointAt(0));
		var accum = [];
		var out = [];
		for (var i = 0; i < str.length; i++) {
			if (i > 0 && isHighSurrogate(str.charAt(i-1)) && isLowSurrogate(str.charAt(i))) continue;
			var cp = str.codePointAt(i);
			if (cp == 43) break; // remove appendices
			var number = isAsciiDigit(cp);
			if (number != lastWasNumber || (cp == 45 && accum.length > 0 && accum[0] != 45)) {
				out.push(createComponent(lastWasNumber, accum));
				accum = [];
				lastWasNumber = number;
			}
			accum.push(cp);
		}
		out.push(createComponent(lastWasNumber, accum));
		return out;
	}

	function get(a, i) {
		return i >= a.length ? {_type: "null"} : a[i];
	}

	var ad = decompose(a);
	var bd = decompose(b);

	for (var i = 0; i < Math.max(ad.length, bd.length); i++) {
		var c = compare(get(ad, i), get(bd, i));
		if (c != 0) return c;
	}
	return 0;
}
