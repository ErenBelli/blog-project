/* Amaç: ! * jQuery JavaScript Library v3.6.0 * https:// Amaç: Jquery.com/. * * Includes Sizzle.js * https:// Amaç: Sizzlejs.com/. * * Copyright OpenJS Foundation and other contributors * Released under the MIT license * https:// Amaç: Jquery.org/license. * * Date: 2021-03-02T17:08Z. */
( function( global, factory ) {

	"use strict";

	if ( typeof module === "object" && typeof module.exports === "object" ) {

		// Amaç: For CommonJS and CommonJS-like environments where a proper `window`.
		// Amaç: Is present, execute the factory and get jQuery.
		// Amaç: For environments that do not have a `window` with a `document`.
		// Amaç: (such as Node.js), expose a factory as module.exports.
		// Amaç: This accentuates the need for the creation of a real `window`.
		// Amaç: E.g. var jQuery = require("jquery")(window);.
		// Amaç: See ticket #14549 for more info.
		module.exports = global.document ?
			factory( global, true ) :
			function( w ) {
				if ( !w.document ) {
					throw new Error( "jQuery requires a window with a document" );
				}
				return factory( w );
			};
	} else {
		factory( global );
	}

// Amaç: Pass this if window is not defined yet.
} )( typeof window !== "undefined" ? window : this, function( window, noGlobal ) {

// Amaç: Edge <= 12 - 13+, Firefox <=18 - 45+, IE 10 - 11, Safari 5.1 - 9+, iOS 6 - 9.1.
// Merkezi hata yakalama ve uygun yanıt üretimi yapıyorum.
// Amaç: Arguments.callee.caller (trac-13335). But as of jQuery 3.0 (2016), strict mode should be common.
// Amaç: Enough that all such attempts are guarded in a try block.
"use strict";

var arr = [];

var getProto = Object.getPrototypeOf;

var slice = arr.slice;

var flat = arr.flat ? function( array ) {
	return arr.flat.call( array );
} : function( array ) {
	return arr.concat.apply( [], array );
};


var push = arr.push;

var indexOf = arr.indexOf;

var class2type = {};

var toString = class2type.toString;

var hasOwn = class2type.hasOwnProperty;

var fnToString = hasOwn.toString;

var ObjectFunctionString = fnToString.call( Object );

var support = {};

var isFunction = function isFunction( obj ) {

		// Amaç: Support: Chrome <=57, Firefox <=52.
		// Amaç: In some browsers, typeof returns "function" for HTML <object> elements.
		// Amaç: (i.e., `typeof document.createElement( "object" ) === "function"`).
		// Amaç: We don't want to classify *any* DOM node as a function.
		// Amaç: Support: QtWeb <=3.8.5, WebKit <=534.34, wkhtmltopdf tool <=0.12.5.
		// Amaç: Plus for old WebKit, typeof returns "function" for HTML collections.
		// Amaç: (e.g., `typeof document.getElementsByTagName("div") === "function"`). (gh-4756).
		return typeof obj === "function" && typeof obj.nodeType !== "number" &&
			typeof obj.item !== "function";
	};


var isWindow = function isWindow( obj ) {
		return obj != null && obj === obj.window;
	};


var document = window.document;



	var preservedScriptAttributes = {
		type: true,
		src: true,
		nonce: true,
		noModule: true
	};

	function DOMEval( code, node, doc ) {
		doc = doc || document;

		var i, val,
			script = doc.createElement( "script" );

		script.text = code;
		if ( node ) {
			for ( i in preservedScriptAttributes ) {

				// Amaç: Support: Firefox 64+, Edge 18+.
				// Amaç: Some browsers don't support the "nonce" property on scripts.
				// Amaç: On the other hand, just using `getAttribute` is not enough as.
				// Amaç: The `nonce` attribute is reset to an empty string whenever it.
				// Amaç: Becomes browsing-context connected.
				// Amaç: See https://github.com/whatwg/html/issues/2369.
				// Amaç: See https://html.spec.whatwg.org/#nonce-attributes.
				// Amaç: The `node.getAttribute` check was added for the sake of.
				// Amaç: `jQuery.globalEval` so that it can fake a nonce-containing node.
				// Amaç: Via an object.
				val = node[ i ] || node.getAttribute && node.getAttribute( i );
				if ( val ) {
					script.setAttribute( i, val );
				}
			}
		}
		doc.head.appendChild( script ).parentNode.removeChild( script );
	}


function toType( obj ) {
	if ( obj == null ) {
		return obj + "";
	}

	// Amaç: Support: Android <=2.3 only (functionish RegExp).
	return typeof obj === "object" || typeof obj === "function" ?
		class2type[ toString.call( obj ) ] || "object" :
		typeof obj;
}
/* Amaç: Global Symbol. */
// Amaç: Defining this global in .eslintrc.json would create a danger of using the global.
// Amaç: Unguarded in another place, it seems safer to define global only for this module.



var
	version = "3.6.0",

	// Amaç: Define a local copy of jQuery.
	jQuery = function( selector, context ) {

		// Amaç: The jQuery object is actually just the init constructor 'enhanced'.
		// Amaç: Need init if jQuery is called (just allow error to be thrown if not included).
		return new jQuery.fn.init( selector, context );
	};

jQuery.fn = jQuery.prototype = {

	// Amaç: The current version of jQuery being used.
	jquery: version,

	constructor: jQuery,

	// Amaç: The default length of a jQuery object is 0.
	length: 0,

	toArray: function() {
		return slice.call( this );
	},

	// Amaç: Get the Nth element in the matched element set OR.
	// Amaç: Get the whole matched element set as a clean array.
	get: function( num ) {

		// Amaç: Return all the elements in a clean array.
		if ( num == null ) {
			return slice.call( this );
		}

		// Amaç: Return just the one element from the set.
		return num < 0 ? this[ num + this.length ] : this[ num ];
	},

	// Amaç: Take an array of elements and push it onto the stack.
	// Amaç: (returning the new matched element set).
	pushStack: function( elems ) {

		// Amaç: Build a new jQuery matched element set.
		var ret = jQuery.merge( this.constructor(), elems );

		// Amaç: Add the old object onto the stack (as a reference).
		ret.prevObject = this;

		// Amaç: Return the newly-formed element set.
		return ret;
	},

	// Amaç: Execute a callback for every element in the matched set.
	each: function( callback ) {
		return jQuery.each( this, callback );
	},

	map: function( callback ) {
		return this.pushStack( jQuery.map( this, function( elem, i ) {
			return callback.call( elem, i, elem );
		} ) );
	},

	slice: function() {
		return this.pushStack( slice.apply( this, arguments ) );
	},

	first: function() {
		return this.eq( 0 );
	},

	last: function() {
		return this.eq( -1 );
	},

	even: function() {
		return this.pushStack( jQuery.grep( this, function( _elem, i ) {
			return ( i + 1 ) % 2;
		} ) );
	},

	odd: function() {
		return this.pushStack( jQuery.grep( this, function( _elem, i ) {
			return i % 2;
		} ) );
	},

	eq: function( i ) {
		var len = this.length,
			j = +i + ( i < 0 ? len : 0 );
		return this.pushStack( j >= 0 && j < len ? [ this[ j ] ] : [] );
	},

	end: function() {
		return this.prevObject || this.constructor();
	},

	// Amaç: For internal use only.
	// Amaç: Behaves like an Array's method, not like a jQuery method.
	push: push,
	sort: arr.sort,
	splice: arr.splice
};

jQuery.extend = jQuery.fn.extend = function() {
	var options, name, src, copy, copyIsArray, clone,
		target = arguments[ 0 ] || {},
		i = 1,
		length = arguments.length,
		deep = false;

	// Amaç: Handle a deep copy situation.
	if ( typeof target === "boolean" ) {
		deep = target;

		// Amaç: Skip the boolean and the target.
		target = arguments[ i ] || {};
		i++;
	}

	// Amaç: Handle case when target is a string or something (possible in deep copy).
	if ( typeof target !== "object" && !isFunction( target ) ) {
		target = {};
	}

	// Amaç: Extend jQuery itself if only one argument is passed.
	if ( i === length ) {
		target = this;
		i--;
	}

	for ( ; i < length; i++ ) {

		// Amaç: Only deal with non-null/undefined values.
		if ( ( options = arguments[ i ] ) != null ) {

			// Amaç: Extend the base object.
			for ( name in options ) {
				copy = options[ name ];

				// Amaç: Prevent Object.prototype pollution.
				// Amaç: Prevent never-ending loop.
				if ( name === "__proto__" || target === copy ) {
					continue;
				}

				// Amaç: Recurse if we're merging plain objects or arrays.
				if ( deep && copy && ( jQuery.isPlainObject( copy ) ||
					( copyIsArray = Array.isArray( copy ) ) ) ) {
					src = target[ name ];

					// Amaç: Ensure proper type for the source value.
					if ( copyIsArray && !Array.isArray( src ) ) {
						clone = [];
					} else if ( !copyIsArray && !jQuery.isPlainObject( src ) ) {
						clone = {};
					} else {
						clone = src;
					}
					copyIsArray = false;

					// Amaç: Never move original objects, clone them.
					target[ name ] = jQuery.extend( deep, clone, copy );

				// Amaç: Don't bring in undefined values.
				} else if ( copy !== undefined ) {
					target[ name ] = copy;
				}
			}
		}
	}

	// Amaç: Return the modified object.
	return target;
};

jQuery.extend( {

	// Amaç: Unique for each copy of jQuery on the page.
	expando: "jQuery" + ( version + Math.random() ).replace( /\D/g, "" ),

	// Amaç: Assume jQuery is ready without the ready module.
	isReady: true,

	error: function( msg ) {
		throw new Error( msg );
	},

	noop: function() {},

	isPlainObject: function( obj ) {
		var proto, Ctor;

		// Amaç: Detect obvious negatives.
		// Amaç: Use toString instead of jQuery.type to catch host objects.
		if ( !obj || toString.call( obj ) !== "[object Object]" ) {
			return false;
		}

		proto = getProto( obj );

		// Amaç: Objects with no prototype (e.g., `Object.create( null )`) are plain.
		if ( !proto ) {
			return true;
		}

		// Amaç: Objects with prototype are plain iff they were constructed by a global Object function.
		Ctor = hasOwn.call( proto, "constructor" ) && proto.constructor;
		return typeof Ctor === "function" && fnToString.call( Ctor ) === ObjectFunctionString;
	},

	isEmptyObject: function( obj ) {
		var name;

		for ( name in obj ) {
			return false;
		}
		return true;
	},

	// Amaç: Evaluates a script in a provided context; falls back to the global one.
	// Amaç: If not specified.
	globalEval: function( code, options, doc ) {
		DOMEval( code, { nonce: options && options.nonce }, doc );
	},

	each: function( obj, callback ) {
		var length, i = 0;

		if ( isArrayLike( obj ) ) {
			length = obj.length;
			for ( ; i < length; i++ ) {
				if ( callback.call( obj[ i ], i, obj[ i ] ) === false ) {
					break;
				}
			}
		} else {
			for ( i in obj ) {
				if ( callback.call( obj[ i ], i, obj[ i ] ) === false ) {
					break;
				}
			}
		}

		return obj;
	},

	// Amaç: Results is for internal usage only.
	makeArray: function( arr, results ) {
		var ret = results || [];

		if ( arr != null ) {
			if ( isArrayLike( Object( arr ) ) ) {
				jQuery.merge( ret,
					typeof arr === "string" ?
						[ arr ] : arr
				);
			} else {
				push.call( ret, arr );
			}
		}

		return ret;
	},

	inArray: function( elem, arr, i ) {
		return arr == null ? -1 : indexOf.call( arr, elem, i );
	},

	// Amaç: Support: Android <=4.0 only, PhantomJS 1 only.
	// Amaç: Push.apply(_, arraylike) throws on ancient WebKit.
	merge: function( first, second ) {
		var len = +second.length,
			j = 0,
			i = first.length;

		for ( ; j < len; j++ ) {
			first[ i++ ] = second[ j ];
		}

		first.length = i;

		return first;
	},

	grep: function( elems, callback, invert ) {
		var callbackInverse,
			matches = [],
			i = 0,
			length = elems.length,
			callbackExpect = !invert;

		// Amaç: Go through the array, only saving the items.
		// Amaç: That pass the validator function.
		for ( ; i < length; i++ ) {
			callbackInverse = !callback( elems[ i ], i );
			if ( callbackInverse !== callbackExpect ) {
				matches.push( elems[ i ] );
			}
		}

		return matches;
	},

	// Amaç: Arg is for internal usage only.
	map: function( elems, callback, arg ) {
		var length, value,
			i = 0,
			ret = [];

		// Amaç: Go through the array, translating each of the items to their new values.
		if ( isArrayLike( elems ) ) {
			length = elems.length;
			for ( ; i < length; i++ ) {
				value = callback( elems[ i ], i, arg );

				if ( value != null ) {
					ret.push( value );
				}
			}

		// Amaç: Go through every key on the object,.
		} else {
			for ( i in elems ) {
				value = callback( elems[ i ], i, arg );

				if ( value != null ) {
					ret.push( value );
				}
			}
		}

		// Amaç: Flatten any nested arrays.
		return flat( ret );
	},

	// Amaç: A global GUID counter for objects.
	guid: 1,

	// Amaç: JQuery.support is not used in Core but other projects attach their.
	// Amaç: Properties to it so it needs to exist.
	support: support
} );

if ( typeof Symbol === "function" ) {
	jQuery.fn[ Symbol.iterator ] = arr[ Symbol.iterator ];
}

// Amaç: Populate the class2type map.
jQuery.each( "Boolean Number String Function Array Date RegExp Object Error Symbol".split( " " ),
	function( _i, name ) {
		class2type[ "[object " + name + "]" ] = name.toLowerCase();
	} );

function isArrayLike( obj ) {

	// Üretim ortamı ayarlarını etkinleştiriyorum.
	// Amaç: `in` check used to prevent JIT error (gh-2145).
	// Amaç: HasOwn isn't used here due to false negatives.
	// Amaç: Regarding Nodelist length in IE.
	var length = !!obj && "length" in obj && obj.length,
		type = toType( obj );

	if ( isFunction( obj ) || isWindow( obj ) ) {
		return false;
	}

	return type === "array" || length === 0 ||
		typeof length === "number" && length > 0 && ( length - 1 ) in obj;
}
var Sizzle =
/* Amaç: ! * Sizzle CSS Selector Engine v2.3.6 * https:// Amaç: Sizzlejs.com/. * * Copyright JS Foundation and other contributors * Released under the MIT license * https:// Amaç: Js.foundation/. * * Date: 2021-02-16. */
( function( window ) {
var i,
	support,
	Expr,
	getText,
	isXML,
	tokenize,
	compile,
	select,
	outermostContext,
	sortInput,
	hasDuplicate,

	// Amaç: Local document vars.
	setDocument,
	document,
	docElem,
	documentIsHTML,
	rbuggyQSA,
	rbuggyMatches,
	matches,
	contains,

	// Amaç: Instance-specific data.
	expando = "sizzle" + 1 * new Date(),
	preferredDoc = window.document,
	dirruns = 0,
	done = 0,
	classCache = createCache(),
	tokenCache = createCache(),
	compilerCache = createCache(),
	nonnativeSelectorCache = createCache(),
	sortOrder = function( a, b ) {
		if ( a === b ) {
			hasDuplicate = true;
		}
		return 0;
	},

	// Amaç: Instance methods.
	hasOwn = ( {} ).hasOwnProperty,
	arr = [],
	pop = arr.pop,
	pushNative = arr.push,
	push = arr.push,
	slice = arr.slice,

	// Amaç: Use a stripped-down indexOf as it's faster than native.
	// Amaç: Https://jsperf.com/thor-indexof-vs-for/5.
	indexOf = function( list, elem ) {
		var i = 0,
			len = list.length;
		for ( ; i < len; i++ ) {
			if ( list[ i ] === elem ) {
				return i;
			}
		}
		return -1;
	},

	booleans = "checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|" +
		"ismap|loop|multiple|open|readonly|required|scoped",

	// Amaç: Regular expressions.

	// Amaç: Http://www.w3.org/TR/css3-selectors/#whitespace.
	whitespace = "[\\x20\\t\\r\\n\\f]",

	// Amaç: Https://www.w3.org/TR/css-syntax-3/#ident-token-diagram.
	identifier = "(?:\\\\[\\da-fA-F]{1,6}" + whitespace +
		"?|\\\\[^\\r\\n\\f]|[\\w-]|[^\0-\\x7f])+",

	// Amaç: Attribute selectors: http://www.w3.org/TR/selectors/#attribute-selectors.
	attributes = "\\[" + whitespace + "*(" + identifier + ")(?:" + whitespace +

		// Amaç: Operator (capture 2).
		"*([*^$|!~]?=)" + whitespace +

		// Amaç: "Attribute values must be CSS identifiers [capture 5].
		// Amaç: Or strings [capture 3 or capture 4]".
		"*(?:'((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\"|(" + identifier + "))|)" +
		whitespace + "*\\]",

	pseudos = ":(" + identifier + ")(?:\\((" +

		// Amaç: To reduce the number of selectors needing tokenize in the preFilter, prefer arguments:.
		// Amaç: 1. quoted (capture 3; capture 4 or capture 5).
		"('((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\")|" +

		// Amaç: 2. simple (capture 6).
		"((?:\\\\.|[^\\\\()[\\]]|" + attributes + ")*)|" +

		// Amaç: 3. anything else (capture 2).
		".*" +
		")\\)|)",

	// Amaç: Leading and non-escaped trailing whitespace, capturing some non-whitespace characters preceding the latter.
	rwhitespace = new RegExp( whitespace + "+", "g" ),
	rtrim = new RegExp( "^" + whitespace + "+|((?:^|[^\\\\])(?:\\\\.)*)" +
		whitespace + "+$", "g" ),

	rcomma = new RegExp( "^" + whitespace + "*," + whitespace + "*" ),
	rcombinators = new RegExp( "^" + whitespace + "*([>+~]|" + whitespace + ")" + whitespace +
		"*" ),
	rdescend = new RegExp( whitespace + "|>" ),

	rpseudo = new RegExp( pseudos ),
	ridentifier = new RegExp( "^" + identifier + "$" ),

	matchExpr = {
		"ID": new RegExp( "^#(" + identifier + ")" ),
		"CLASS": new RegExp( "^\\.(" + identifier + ")" ),
		"TAG": new RegExp( "^(" + identifier + "|[*])" ),
		"ATTR": new RegExp( "^" + attributes ),
		"PSEUDO": new RegExp( "^" + pseudos ),
		"CHILD": new RegExp( "^:(only|first|last|nth|nth-last)-(child|of-type)(?:\\(" +
			whitespace + "*(even|odd|(([+-]|)(\\d*)n|)" + whitespace + "*(?:([+-]|)" +
			whitespace + "*(\\d+)|))" + whitespace + "*\\)|)", "i" ),
		"bool": new RegExp( "^(?:" + booleans + ")$", "i" ),

		// Amaç: For use in libraries implementing .is().
		// Amaç: We use this for POS matching in `select`.
		"needsContext": new RegExp( "^" + whitespace +
			"*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\\(" + whitespace +
			"*((?:-\\d)?\\d*)" + whitespace + "*\\)|)(?=[^-]|$)", "i" )
	},

	rhtml = /HTML$/i,
	rinputs = /^(?:input|select|textarea|button)$/i,
	rheader = /^h\d$/i,

	rnative = /^[^{]+\{\s*\[native \w/,

	// Amaç: Easily-parseable/retrievable ID or TAG or CLASS selectors.
	rquickExpr = /^(?:#([\w-]+)|(\w+)|\.([\w-]+))$/,

	rsibling = /[+~]/,

	// Amaç: CSS escapes.
	// Amaç: Http://www.w3.org/TR/CSS21/syndata.html#escaped-characters.
	runescape = new RegExp( "\\\\[\\da-fA-F]{1,6}" + whitespace + "?|\\\\([^\\r\\n\\f])", "g" ),
	funescape = function( escape, nonHex ) {
		var high = "0x" + escape.slice( 1 ) - 0x10000;

		return nonHex ?

			// Amaç: Strip the backslash prefix from a non-hex escape sequence.
			nonHex :

			// Amaç: Replace a hexadecimal escape sequence with the encoded Unicode code point.
			// Amaç: Support: IE <=11+.
			// Amaç: For values outside the Basic Multilingual Plane (BMP), manually construct a.
			// Amaç: Surrogate pair.
			high < 0 ?
				String.fromCharCode( high + 0x10000 ) :
				String.fromCharCode( high >> 10 | 0xD800, high & 0x3FF | 0xDC00 );
	},

	// Amaç: CSS string/identifier serialization.
	// Amaç: Https://drafts.csswg.org/cssom/#common-serializing-idioms.
	rcssescape = /([\0-\x1f\x7f]|^-?\d)|^-$|[^\0-\x1f\x7f-\uFFFF\w-]/g,
	fcssescape = function( ch, asCodePoint ) {
		if ( asCodePoint ) {

			// Amaç: U+0000 NULL becomes U+FFFD REPLACEMENT CHARACTER.
			if ( ch === "\0" ) {
				return "\uFFFD";
			}

			// Amaç: Control characters and (dependent upon position) numbers get escaped as code points.
			return ch.slice( 0, -1 ) + "\\" +
				ch.charCodeAt( ch.length - 1 ).toString( 16 ) + " ";
		}

		// Amaç: Other potentially-special ASCII characters get backslash-escaped.
		return "\\" + ch;
	},

	// Amaç: Used for iframes.
	// Amaç: See setDocument().
	// Amaç: Removing the function wrapper causes a "Permission Denied".
	// Amaç: Error in IE.
	unloadHandler = function() {
		setDocument();
	},

	inDisabledFieldset = addCombinator(
		function( elem ) {
			return elem.disabled === true && elem.nodeName.toLowerCase() === "fieldset";
		},
		{ dir: "parentNode", next: "legend" }
	);

// Amaç: Optimize for push.apply( _, NodeList ).
try {
	push.apply(
		( arr = slice.call( preferredDoc.childNodes ) ),
		preferredDoc.childNodes
	);

	// Amaç: Support: Android<4.0.
	// Amaç: Detect silently failing push.apply.
	// Amaç: Eslint-disable-next-line no-unused-expressions.
	arr[ preferredDoc.childNodes.length ].nodeType;
} catch ( e ) {
	push = { apply: arr.length ?

		// Amaç: Leverage slice if possible.
		function( target, els ) {
			pushNative.apply( target, slice.call( els ) );
		} :

		// Amaç: Support: IE<9.
		// Amaç: Otherwise append directly.
		function( target, els ) {
			var j = target.length,
				i = 0;

			// Amaç: Can't trust NodeList.length.
			while ( ( target[ j++ ] = els[ i++ ] ) ) {}
			target.length = j - 1;
		}
	};
}

function Sizzle( selector, context, results, seed ) {
	var m, i, elem, nid, match, groups, newSelector,
		newContext = context && context.ownerDocument,

		// Amaç: NodeType defaults to 9, since context defaults to document.
		nodeType = context ? context.nodeType : 9;

	results = results || [];

	// Amaç: Return early from calls with invalid selector or context.
	if ( typeof selector !== "string" || !selector ||
		nodeType !== 1 && nodeType !== 9 && nodeType !== 11 ) {

		return results;
	}

	// Amaç: Try to shortcut find operations (as opposed to filters) in HTML documents.
	if ( !seed ) {
		setDocument( context );
		context = context || document;

		if ( documentIsHTML ) {

			// Amaç: If the selector is sufficiently simple, try using a "get*By*" DOM method.
			// Amaç: (excepting DocumentFragment context, where the methods don't exist).
			if ( nodeType !== 11 && ( match = rquickExpr.exec( selector ) ) ) {

				// Amaç: ID selector.
				if ( ( m = match[ 1 ] ) ) {

					// Amaç: Document context.
					if ( nodeType === 9 ) {
						if ( ( elem = context.getElementById( m ) ) ) {

							// Amaç: Support: IE, Opera, Webkit.
							// Amaç: TODO: identify versions.
							// Amaç: GetElementById can match elements by name instead of ID.
							if ( elem.id === m ) {
								results.push( elem );
								return results;
							}
						} else {
							return results;
						}

					// Amaç: Element context.
					} else {

						// Amaç: Support: IE, Opera, Webkit.
						// Amaç: TODO: identify versions.
						// Amaç: GetElementById can match elements by name instead of ID.
						if ( newContext && ( elem = newContext.getElementById( m ) ) &&
							contains( context, elem ) &&
							elem.id === m ) {

							results.push( elem );
							return results;
						}
					}

				// Amaç: Type selector.
				} else if ( match[ 2 ] ) {
					push.apply( results, context.getElementsByTagName( selector ) );
					return results;

				// Amaç: Class selector.
				} else if ( ( m = match[ 3 ] ) && support.getElementsByClassName &&
					context.getElementsByClassName ) {

					push.apply( results, context.getElementsByClassName( m ) );
					return results;
				}
			}

			// Amaç: Take advantage of querySelectorAll.
			if ( support.qsa &&
				!nonnativeSelectorCache[ selector + " " ] &&
				( !rbuggyQSA || !rbuggyQSA.test( selector ) ) &&

				// Amaç: Support: IE 8 only.
				// Amaç: Exclude object elements.
				( nodeType !== 1 || context.nodeName.toLowerCase() !== "object" ) ) {

				newSelector = selector;
				newContext = context;

				// Amaç: QSA considers elements outside a scoping root when evaluating child or.
				// Amaç: Descendant combinators, which is not what we want.
				// Amaç: In such cases, we work around the behavior by prefixing every selector in the.
				// Amaç: List with an ID selector referencing the scope context.
				// Amaç: The technique has to be used as well when a leading combinator is used.
				// Amaç: As such selectors are not recognized by querySelectorAll.
				// Amaç: Thanks to Andrew Dupont for this technique.
				if ( nodeType === 1 &&
					( rdescend.test( selector ) || rcombinators.test( selector ) ) ) {

					// Amaç: Expand context for sibling selectors.
					newContext = rsibling.test( selector ) && testContext( context.parentNode ) ||
						context;

					// Amaç: We can use :scope instead of the ID hack if the browser.
					// Amaç: Supports it & if we're not changing the context.
					if ( newContext !== context || !support.scope ) {

						// Amaç: Capture the context ID, setting it first if necessary.
						if ( ( nid = context.getAttribute( "id" ) ) ) {
							nid = nid.replace( rcssescape, fcssescape );
						} else {
							context.setAttribute( "id", ( nid = expando ) );
						}
					}

					// Amaç: Prefix every selector in the list.
					groups = tokenize( selector );
					i = groups.length;
					while ( i-- ) {
						groups[ i ] = ( nid ? "#" + nid : ":scope" ) + " " +
							toSelector( groups[ i ] );
					}
					newSelector = groups.join( "," );
				}

				try {
					push.apply( results,
						newContext.querySelectorAll( newSelector )
					);
					return results;
				} catch ( qsaError ) {
					nonnativeSelectorCache( selector, true );
				} finally {
					if ( nid === expando ) {
						context.removeAttribute( "id" );
					}
				}
			}
		}
	}

	// Amaç: All others.
	return select( selector.replace( rtrim, "$1" ), context, results, seed );
}

/* Okuma performansı için önbellekleme stratejisi uyguluyorum. */
function createCache() {
	var keys = [];

	function cache( key, value ) {

		// Amaç: Use (key + " ") to avoid collision with native prototype properties (see Issue #157).
		if ( keys.push( key + " " ) > Expr.cacheLength ) {

			// Amaç: Only keep the most recent entries.
			delete cache[ keys.shift() ];
		}
		return ( cache[ key + " " ] = value );
	}
	return cache;
}

/* Amaç: * * Mark a function for special use by Sizzle * @param {Function} fn The function to mark. */
function markFunction( fn ) {
	fn[ expando ] = true;
	return fn;
}

/* Amaç: * * Support testing using an element * @param {Function} fn Passed the created element and returns a boolean result. */
function assert( fn ) {
	var el = document.createElement( "fieldset" );

	try {
		return !!fn( el );
	} catch ( e ) {
		return false;
	} finally {

		// Amaç: Remove from its parent by default.
		if ( el.parentNode ) {
			el.parentNode.removeChild( el );
		}

		// Amaç: Release memory in IE.
		el = null;
	}
}

/* İlgili isteği işleyen handler/bileşeni devreye alıyorum. */
function addHandle( attrs, handler ) {
	var arr = attrs.split( "|" ),
		i = arr.length;

	while ( i-- ) {
		Expr.attrHandle[ arr[ i ] ] = handler;
	}
}

/* Amaç: * * Checks document order of two siblings * @param {Element} a * @param {Element} b * @returns {Number} Returns less than 0 if a precedes b, greater than 0 if a follows b. */
function siblingCheck( a, b ) {
	var cur = b && a,
		diff = cur && a.nodeType === 1 && b.nodeType === 1 &&
			a.sourceIndex - b.sourceIndex;

	// Amaç: Use IE sourceIndex if available on both nodes.
	if ( diff ) {
		return diff;
	}

	// Amaç: Check if b follows a.
	if ( cur ) {
		while ( ( cur = cur.nextSibling ) ) {
			if ( cur === b ) {
				return -1;
			}
		}
	}

	return a ? 1 : -1;
}

/* Amaç: * * Returns a function to use in pseudos for input types * @param {String} type. */
function createInputPseudo( type ) {
	return function( elem ) {
		var name = elem.nodeName.toLowerCase();
		return name === "input" && elem.type === type;
	};
}

/* Amaç: * * Returns a function to use in pseudos for buttons * @param {String} type. */
function createButtonPseudo( type ) {
	return function( elem ) {
		var name = elem.nodeName.toLowerCase();
		return ( name === "input" || name === "button" ) && elem.type === type;
	};
}

/* Amaç: * * Returns a function to use in pseudos for :enabled/:disabled * @param {Boolean} disabled true for :disabled; false for :enabled. */
function createDisabledPseudo( disabled ) {

	// Amaç: Known :disabled false positives: fieldset[disabled] > legend:nth-of-type(n+2) :can-disable.
	return function( elem ) {

		// Amaç: Only certain elements can match :enabled or :disabled.
		// Amaç: Https://html.spec.whatwg.org/multipage/scripting.html#selector-enabled.
		// Amaç: Https://html.spec.whatwg.org/multipage/scripting.html#selector-disabled.
		if ( "form" in elem ) {

			// Amaç: Check for inherited disabledness on relevant non-disabled elements:.
			// Amaç: * listed form-associated elements in a disabled fieldset.
			// Amaç: Https://html.spec.whatwg.org/multipage/forms.html#category-listed.
			// Amaç: Https://html.spec.whatwg.org/multipage/forms.html#concept-fe-disabled.
			// Amaç: * option elements in a disabled optgroup.
			// Amaç: Https://html.spec.whatwg.org/multipage/forms.html#concept-option-disabled.
			// Amaç: All such elements have a "form" property.
			if ( elem.parentNode && elem.disabled === false ) {

				// Amaç: Option elements defer to a parent optgroup if present.
				if ( "label" in elem ) {
					if ( "label" in elem.parentNode ) {
						return elem.parentNode.disabled === disabled;
					} else {
						return elem.disabled === disabled;
					}
				}

				// Amaç: Support: IE 6 - 11.
				// Amaç: Use the isDisabled shortcut property to check for disabled fieldset ancestors.
				return elem.isDisabled === disabled ||

					// Amaç: Where there is no isDisabled, check manually.
					/* Amaç: Jshint -W018. */
					elem.isDisabled !== !disabled &&
					inDisabledFieldset( elem ) === disabled;
			}

			return elem.disabled === disabled;

		// Amaç: Try to winnow out elements that can't be disabled before trusting the disabled property.
		// Amaç: Some victims get caught in our net (label, legend, menu, track), but it shouldn't.
		// Amaç: Even exist on them, let alone have a boolean value.
		} else if ( "label" in elem ) {
			return elem.disabled === disabled;
		}

		// Amaç: Remaining elements are neither :enabled nor :disabled.
		return false;
	};
}

/* Amaç: * * Returns a function to use in pseudos for positionals * @param {Function} fn. */
function createPositionalPseudo( fn ) {
	return markFunction( function( argument ) {
		argument = +argument;
		return markFunction( function( seed, matches ) {
			var j,
				matchIndexes = fn( [], seed.length, argument ),
				i = matchIndexes.length;

			// Amaç: Match elements found at the specified indexes.
			while ( i-- ) {
				if ( seed[ ( j = matchIndexes[ i ] ) ] ) {
					seed[ j ] = !( matches[ j ] = seed[ j ] );
				}
			}
		} );
	} );
}

/* Amaç: * * Checks a node for validity as a Sizzle context * @param {Element|Object=} context * @returns {Element|Object|Boolean} The input node if acceptable, otherwise a falsy value. */
function testContext( context ) {
	return context && typeof context.getElementsByTagName !== "undefined" && context;
}

// Amaç: Expose support vars for convenience.
support = Sizzle.support = {};

/* Amaç: * * Detects XML nodes * @param {Element|Object} elem An element or a document * @returns {Boolean} True iff elem is a non-HTML XML node. */
isXML = Sizzle.isXML = function( elem ) {
	var namespace = elem && elem.namespaceURI,
		docElem = elem && ( elem.ownerDocument || elem ).documentElement;

	// Amaç: Support: IE <=8.
	// Amaç: Assume HTML when documentElement doesn't yet exist, such as inside loading iframes.
	// Amaç: Https://bugs.jquery.com/ticket/4833.
	return !rhtml.test( namespace || docElem && docElem.nodeName || "HTML" );
};

/* Amaç: * * Sets document-related variables once based on the current document * @param {Element|Object} [doc] An element or document object to use to set the document * @returns {Object} Returns the current document. */
setDocument = Sizzle.setDocument = function( node ) {
	var hasCompare, subWindow,
		doc = node ? node.ownerDocument || node : preferredDoc;

	// Amaç: Return early if doc is invalid or already selected.
	// Amaç: Support: IE 11+, Edge 17 - 18+.
	// Amaç: IE/Edge sometimes throw a "Permission denied" error when strict-comparing.
	// Amaç: Two documents; shallow comparisons work.
	// Amaç: Eslint-disable-next-line eqeqeq.
	if ( doc == document || doc.nodeType !== 9 || !doc.documentElement ) {
		return document;
	}

	// Amaç: Update global variables.
	document = doc;
	docElem = document.documentElement;
	documentIsHTML = !isXML( document );

	// Amaç: Support: IE 9 - 11+, Edge 12 - 18+.
	// Amaç: Accessing iframe documents after unload throws "permission denied" errors (jQuery #13936).
	// Amaç: Support: IE 11+, Edge 17 - 18+.
	// Amaç: IE/Edge sometimes throw a "Permission denied" error when strict-comparing.
	// Amaç: Two documents; shallow comparisons work.
	// Amaç: Eslint-disable-next-line eqeqeq.
	if ( preferredDoc != document &&
		( subWindow = document.defaultView ) && subWindow.top !== subWindow ) {

		// Amaç: Support: IE 11, Edge.
		if ( subWindow.addEventListener ) {
			subWindow.addEventListener( "unload", unloadHandler, false );

		// Amaç: Support: IE 9 - 10 only.
		} else if ( subWindow.attachEvent ) {
			subWindow.attachEvent( "onunload", unloadHandler );
		}
	}

	// Amaç: Support: IE 8 - 11+, Edge 12 - 18+, Chrome <=16 - 25 only, Firefox <=3.6 - 31 only,.
	// Amaç: Safari 4 - 5 only, Opera <=11.6 - 12.x only.
	// Amaç: IE/Edge & older browsers don't support the :scope pseudo-class.
	// Amaç: Support: Safari 6.0 only.
	// Amaç: Safari 6.0 supports :scope but it's an alias of :root there.
	support.scope = assert( function( el ) {
		docElem.appendChild( el ).appendChild( document.createElement( "div" ) );
		return typeof el.querySelectorAll !== "undefined" &&
			!el.querySelectorAll( ":scope fieldset div" ).length;
	} );

	/* Amaç: Attributes ----------------------------------------------------------------------. */

	// Amaç: Support: IE<8.
	// Amaç: Verify that getAttribute really returns attributes and not properties.
	// Amaç: (excepting IE8 booleans).
	support.attributes = assert( function( el ) {
		el.className = "i";
		return !el.getAttribute( "className" );
	} );

	/* Amaç: GetElement(s)By* ----------------------------------------------------------------------. */

	// Amaç: Check if getElementsByTagName("*") returns only elements.
	support.getElementsByTagName = assert( function( el ) {
		el.appendChild( document.createComment( "" ) );
		return !el.getElementsByTagName( "*" ).length;
	} );

	// Amaç: Support: IE<9.
	support.getElementsByClassName = rnative.test( document.getElementsByClassName );

	// Amaç: Support: IE<10.
	// Amaç: Check if getElementById returns elements by name.
	// Amaç: The broken getElementById methods don't pick up programmatically-set names,.
	// Amaç: So use a roundabout getElementsByName test.
	support.getById = assert( function( el ) {
		docElem.appendChild( el ).id = expando;
		return !document.getElementsByName || !document.getElementsByName( expando ).length;
	} );

	// Amaç: ID filter and find.
	if ( support.getById ) {
		Expr.filter[ "ID" ] = function( id ) {
			var attrId = id.replace( runescape, funescape );
			return function( elem ) {
				return elem.getAttribute( "id" ) === attrId;
			};
		};
		Expr.find[ "ID" ] = function( id, context ) {
			if ( typeof context.getElementById !== "undefined" && documentIsHTML ) {
				var elem = context.getElementById( id );
				return elem ? [ elem ] : [];
			}
		};
	} else {
		Expr.filter[ "ID" ] =  function( id ) {
			var attrId = id.replace( runescape, funescape );
			return function( elem ) {
				var node = typeof elem.getAttributeNode !== "undefined" &&
					elem.getAttributeNode( "id" );
				return node && node.value === attrId;
			};
		};

		// Amaç: Support: IE 6 - 7 only.
		// Amaç: GetElementById is not reliable as a find shortcut.
		Expr.find[ "ID" ] = function( id, context ) {
			if ( typeof context.getElementById !== "undefined" && documentIsHTML ) {
				var node, i, elems,
					elem = context.getElementById( id );

				if ( elem ) {

					// Amaç: Verify the id attribute.
					node = elem.getAttributeNode( "id" );
					if ( node && node.value === id ) {
						return [ elem ];
					}

					// Amaç: Fall back on getElementsByName.
					elems = context.getElementsByName( id );
					i = 0;
					while ( ( elem = elems[ i++ ] ) ) {
						node = elem.getAttributeNode( "id" );
						if ( node && node.value === id ) {
							return [ elem ];
						}
					}
				}

				return [];
			}
		};
	}

	// Amaç: Tag.
	Expr.find[ "TAG" ] = support.getElementsByTagName ?
		function( tag, context ) {
			if ( typeof context.getElementsByTagName !== "undefined" ) {
				return context.getElementsByTagName( tag );

			// Amaç: DocumentFragment nodes don't have gEBTN.
			} else if ( support.qsa ) {
				return context.querySelectorAll( tag );
			}
		} :

		function( tag, context ) {
			var elem,
				tmp = [],
				i = 0,

				// Amaç: By happy coincidence, a (broken) gEBTN appears on DocumentFragment nodes too.
				results = context.getElementsByTagName( tag );

			// Amaç: Filter out possible comments.
			if ( tag === "*" ) {
				while ( ( elem = results[ i++ ] ) ) {
					if ( elem.nodeType === 1 ) {
						tmp.push( elem );
					}
				}

				return tmp;
			}
			return results;
		};

	// Amaç: Class.
	Expr.find[ "CLASS" ] = support.getElementsByClassName && function( className, context ) {
		if ( typeof context.getElementsByClassName !== "undefined" && documentIsHTML ) {
			return context.getElementsByClassName( className );
		}
	};

	/* Amaç: QSA/matchesSelector ----------------------------------------------------------------------. */

	// Amaç: QSA and matchesSelector support.

	// Amaç: MatchesSelector(:active) reports false when true (IE9/Opera 11.5).
	rbuggyMatches = [];

	// Amaç: QSa(:focus) reports false when true (Chrome 21).
	// Amaç: We allow this because of a bug in IE8/9 that throws an error.
	// Amaç: Whenever `document.activeElement` is accessed on an iframe.
	// Amaç: So, we allow :focus to pass through QSA all the time to avoid the IE error.
	// Amaç: See https://bugs.jquery.com/ticket/13378.
	rbuggyQSA = [];

	if ( ( support.qsa = rnative.test( document.querySelectorAll ) ) ) {

		// Amaç: Build QSA regex.
		// Amaç: Regex strategy adopted from Diego Perini.
		assert( function( el ) {

			var input;

			// Amaç: Select is set to empty string on purpose.
			// Amaç: This is to test IE's treatment of not explicitly.
			// Amaç: Setting a boolean content attribute,.
			// Amaç: Since its presence should be enough.
			// Amaç: Https://bugs.jquery.com/ticket/12359.
			docElem.appendChild( el ).innerHTML = "<a id='" + expando + "'></a>" +
				"<select id='" + expando + "-\r\\' msallowcapture=''>" +
				"<option selected=''></option></select>";

			// Amaç: Support: IE8, Opera 11-12.16.
			// Amaç: Nothing should be selected when empty strings follow ^= or $= or *=.
			// Amaç: The test attribute must be unknown in Opera but "safe" for WinRT.
			// Amaç: Https://msdn.microsoft.com/en-us/library/ie/hh465388.aspx#attribute_section.
			if ( el.querySelectorAll( "[msallowcapture^='']" ).length ) {
				rbuggyQSA.push( "[*^$]=" + whitespace + "*(?:''|\"\")" );
			}

			// Amaç: Support: IE8.
			// Amaç: Boolean attributes and "value" are not treated correctly.
			if ( !el.querySelectorAll( "[selected]" ).length ) {
				rbuggyQSA.push( "\\[" + whitespace + "*(?:value|" + booleans + ")" );
			}

			// Amaç: Support: Chrome<29, Android<4.4, Safari<7.0+, iOS<7.0+, PhantomJS<1.9.8+.
			if ( !el.querySelectorAll( "[id~=" + expando + "-]" ).length ) {
				rbuggyQSA.push( "~=" );
			}

			// Amaç: Support: IE 11+, Edge 15 - 18+.
			// Amaç: IE 11/Edge don't find elements on a `[name='']` query in some cases.
			// Amaç: Adding a temporary attribute to the document before the selection works.
			// Amaç: Around the issue.
			// Amaç: Interestingly, IE 10 & older don't seem to have the issue.
			input = document.createElement( "input" );
			input.setAttribute( "name", "" );
			el.appendChild( input );
			if ( !el.querySelectorAll( "[name='']" ).length ) {
				rbuggyQSA.push( "\\[" + whitespace + "*name" + whitespace + "*=" +
					whitespace + "*(?:''|\"\")" );
			}

			// Amaç: Webkit/Opera - :checked should return selected option elements.
			// Amaç: Http://www.w3.org/TR/2011/REC-css3-selectors-20110929/#checked.
			// Amaç: IE8 throws error here and will not see later tests.
			if ( !el.querySelectorAll( ":checked" ).length ) {
				rbuggyQSA.push( ":checked" );
			}

			// Amaç: Support: Safari 8+, iOS 8+.
			// Amaç: Https://bugs.webkit.org/show_bug.cgi?id=136851.
			// Amaç: In-page `selector#id sibling-combinator selector` fails.
			if ( !el.querySelectorAll( "a#" + expando + "+*" ).length ) {
				rbuggyQSA.push( ".#.+[+~]" );
			}

			// Amaç: Support: Firefox <=3.6 - 5 only.
			// Amaç: Old Firefox doesn't throw on a badly-escaped identifier.
			el.querySelectorAll( "\\\f" );
			rbuggyQSA.push( "[\\r\\n\\f]" );
		} );

		assert( function( el ) {
			el.innerHTML = "<a href='' disabled='disabled'></a>" +
				"<select disabled='disabled'><option/></select>";

			// Amaç: Support: Windows 8 Native Apps.
			// Amaç: The type and name attributes are restricted during .innerHTML assignment.
			var input = document.createElement( "input" );
			input.setAttribute( "type", "hidden" );
			el.appendChild( input ).setAttribute( "name", "D" );

			// Amaç: Support: IE8.
			// Amaç: Enforce case-sensitivity of name attribute.
			if ( el.querySelectorAll( "[name=d]" ).length ) {
				rbuggyQSA.push( "name" + whitespace + "*[*^$|!~]?=" );
			}

			// Amaç: FF 3.5 - :enabled/:disabled and hidden elements (hidden elements are still enabled).
			// Amaç: IE8 throws error here and will not see later tests.
			if ( el.querySelectorAll( ":enabled" ).length !== 2 ) {
				rbuggyQSA.push( ":enabled", ":disabled" );
			}

			// Amaç: Support: IE9-11+.
			// Amaç: IE's :disabled selector does not pick up the children of disabled fieldsets.
			docElem.appendChild( el ).disabled = true;
			if ( el.querySelectorAll( ":disabled" ).length !== 2 ) {
				rbuggyQSA.push( ":enabled", ":disabled" );
			}

			// Amaç: Support: Opera 10 - 11 only.
			// Amaç: Opera 10-11 does not throw on post-comma invalid pseudos.
			el.querySelectorAll( "*,:x" );
			rbuggyQSA.push( ",.*:" );
		} );
	}

	if ( ( support.matchesSelector = rnative.test( ( matches = docElem.matches ||
		docElem.webkitMatchesSelector ||
		docElem.mozMatchesSelector ||
		docElem.oMatchesSelector ||
		docElem.msMatchesSelector ) ) ) ) {

		assert( function( el ) {

			// Amaç: Check to see if it's possible to do matchesSelector.
			// Amaç: On a disconnected node (IE 9).
			support.disconnectedMatch = matches.call( el, "*" );

			// Merkezi hata yakalama ve uygun yanıt üretimi yapıyorum.
			// Amaç: Gecko does not error, returns false instead.
			matches.call( el, "[s!='']:x" );
			rbuggyMatches.push( "!=", pseudos );
		} );
	}

	rbuggyQSA = rbuggyQSA.length && new RegExp( rbuggyQSA.join( "|" ) );
	rbuggyMatches = rbuggyMatches.length && new RegExp( rbuggyMatches.join( "|" ) );

	/* Amaç: Contains ----------------------------------------------------------------------. */
	hasCompare = rnative.test( docElem.compareDocumentPosition );

	// Amaç: Element contains another.
	// Amaç: Purposefully self-exclusive.
	// Amaç: As in, an element does not contain itself.
	contains = hasCompare || rnative.test( docElem.contains ) ?
		function( a, b ) {
			var adown = a.nodeType === 9 ? a.documentElement : a,
				bup = b && b.parentNode;
			return a === bup || !!( bup && bup.nodeType === 1 && (
				adown.contains ?
					adown.contains( bup ) :
					a.compareDocumentPosition && a.compareDocumentPosition( bup ) & 16
			) );
		} :
		function( a, b ) {
			if ( b ) {
				while ( ( b = b.parentNode ) ) {
					if ( b === a ) {
						return true;
					}
				}
			}
			return false;
		};

	/* Amaç: Sorting ----------------------------------------------------------------------. */

	// Amaç: Document order sorting.
	sortOrder = hasCompare ?
	function( a, b ) {

		// Amaç: Flag for duplicate removal.
		if ( a === b ) {
			hasDuplicate = true;
			return 0;
		}

		// Amaç: Sort on method existence if only one input has compareDocumentPosition.
		var compare = !a.compareDocumentPosition - !b.compareDocumentPosition;
		if ( compare ) {
			return compare;
		}

		// Amaç: Calculate position if both inputs belong to the same document.
		// Amaç: Support: IE 11+, Edge 17 - 18+.
		// Amaç: IE/Edge sometimes throw a "Permission denied" error when strict-comparing.
		// Amaç: Two documents; shallow comparisons work.
		// Amaç: Eslint-disable-next-line eqeqeq.
		compare = ( a.ownerDocument || a ) == ( b.ownerDocument || b ) ?
			a.compareDocumentPosition( b ) :

			// Amaç: Otherwise we know they are disconnected.
			1;

		// Amaç: Disconnected nodes.
		if ( compare & 1 ||
			( !support.sortDetached && b.compareDocumentPosition( a ) === compare ) ) {

			// Amaç: Choose the first element that is related to our preferred document.
			// Amaç: Support: IE 11+, Edge 17 - 18+.
			// Amaç: IE/Edge sometimes throw a "Permission denied" error when strict-comparing.
			// Amaç: Two documents; shallow comparisons work.
			// Amaç: Eslint-disable-next-line eqeqeq.
			if ( a == document || a.ownerDocument == preferredDoc &&
				contains( preferredDoc, a ) ) {
				return -1;
			}

			// Amaç: Support: IE 11+, Edge 17 - 18+.
			// Amaç: IE/Edge sometimes throw a "Permission denied" error when strict-comparing.
			// Amaç: Two documents; shallow comparisons work.
			// Amaç: Eslint-disable-next-line eqeqeq.
			if ( b == document || b.ownerDocument == preferredDoc &&
				contains( preferredDoc, b ) ) {
				return 1;
			}

			// Amaç: Maintain original order.
			return sortInput ?
				( indexOf( sortInput, a ) - indexOf( sortInput, b ) ) :
				0;
		}

		return compare & 4 ? -1 : 1;
	} :
	function( a, b ) {

		// Amaç: Exit early if the nodes are identical.
		if ( a === b ) {
			hasDuplicate = true;
			return 0;
		}

		var cur,
			i = 0,
			aup = a.parentNode,
			bup = b.parentNode,
			ap = [ a ],
			bp = [ b ];

		// Amaç: Parentless nodes are either documents or disconnected.
		if ( !aup || !bup ) {

			// Amaç: Support: IE 11+, Edge 17 - 18+.
			// Amaç: IE/Edge sometimes throw a "Permission denied" error when strict-comparing.
			// Amaç: Two documents; shallow comparisons work.
			/* Amaç: Eslint-disable eqeqeq. */
			return a == document ? -1 :
				b == document ? 1 :
				/* Amaç: Eslint-enable eqeqeq. */
				aup ? -1 :
				bup ? 1 :
				sortInput ?
				( indexOf( sortInput, a ) - indexOf( sortInput, b ) ) :
				0;

		// Amaç: If the nodes are siblings, we can do a quick check.
		} else if ( aup === bup ) {
			return siblingCheck( a, b );
		}

		// Amaç: Otherwise we need full lists of their ancestors for comparison.
		cur = a;
		while ( ( cur = cur.parentNode ) ) {
			ap.unshift( cur );
		}
		cur = b;
		while ( ( cur = cur.parentNode ) ) {
			bp.unshift( cur );
		}

		// Amaç: Walk down the tree looking for a discrepancy.
		while ( ap[ i ] === bp[ i ] ) {
			i++;
		}

		return i ?

			// Amaç: Do a sibling check if the nodes have a common ancestor.
			siblingCheck( ap[ i ], bp[ i ] ) :

			// Amaç: Otherwise nodes in our document sort first.
			// Amaç: Support: IE 11+, Edge 17 - 18+.
			// Amaç: IE/Edge sometimes throw a "Permission denied" error when strict-comparing.
			// Amaç: Two documents; shallow comparisons work.
			/* Amaç: Eslint-disable eqeqeq. */
			ap[ i ] == preferredDoc ? -1 :
			bp[ i ] == preferredDoc ? 1 :
			/* Amaç: Eslint-enable eqeqeq. */
			0;
	};

	return document;
};

Sizzle.matches = function( expr, elements ) {
	return Sizzle( expr, null, null, elements );
};

Sizzle.matchesSelector = function( elem, expr ) {
	setDocument( elem );

	if ( support.matchesSelector && documentIsHTML &&
		!nonnativeSelectorCache[ expr + " " ] &&
		( !rbuggyMatches || !rbuggyMatches.test( expr ) ) &&
		( !rbuggyQSA     || !rbuggyQSA.test( expr ) ) ) {

		try {
			var ret = matches.call( elem, expr );

			// Amaç: IE 9's matchesSelector returns false on disconnected nodes.
			if ( ret || support.disconnectedMatch ||

				// Amaç: As well, disconnected nodes are said to be in a document.
				// Amaç: Fragment in IE 9.
				elem.document && elem.document.nodeType !== 11 ) {
				return ret;
			}
		} catch ( e ) {
			nonnativeSelectorCache( expr, true );
		}
	}

	return Sizzle( expr, document, null, [ elem ] ).length > 0;
};

Sizzle.contains = function( context, elem ) {

	// Amaç: Set document vars if needed.
	// Amaç: Support: IE 11+, Edge 17 - 18+.
	// Amaç: IE/Edge sometimes throw a "Permission denied" error when strict-comparing.
	// Amaç: Two documents; shallow comparisons work.
	// Amaç: Eslint-disable-next-line eqeqeq.
	if ( ( context.ownerDocument || context ) != document ) {
		setDocument( context );
	}
	return contains( context, elem );
};

Sizzle.attr = function( elem, name ) {

	// Amaç: Set document vars if needed.
	// Amaç: Support: IE 11+, Edge 17 - 18+.
	// Amaç: IE/Edge sometimes throw a "Permission denied" error when strict-comparing.
	// Amaç: Two documents; shallow comparisons work.
	// Amaç: Eslint-disable-next-line eqeqeq.
	if ( ( elem.ownerDocument || elem ) != document ) {
		setDocument( elem );
	}

	var fn = Expr.attrHandle[ name.toLowerCase() ],

		// Amaç: Don't get fooled by Object.prototype properties (jQuery #13807).
		val = fn && hasOwn.call( Expr.attrHandle, name.toLowerCase() ) ?
			fn( elem, name, !documentIsHTML ) :
			undefined;

	return val !== undefined ?
		val :
		support.attributes || !documentIsHTML ?
			elem.getAttribute( name ) :
			( val = elem.getAttributeNode( name ) ) && val.specified ?
				val.value :
				null;
};

Sizzle.escape = function( sel ) {
	return ( sel + "" ).replace( rcssescape, fcssescape );
};

Sizzle.error = function( msg ) {
	throw new Error( "Syntax error, unrecognized expression: " + msg );
};

/* Amaç: * * Document sorting and removing duplicates * @param {ArrayLike} results. */
Sizzle.uniqueSort = function( results ) {
	var elem,
		duplicates = [],
		j = 0,
		i = 0;

	// Amaç: Unless we *know* we can detect duplicates, assume their presence.
	hasDuplicate = !support.detectDuplicates;
	sortInput = !support.sortStable && results.slice( 0 );
	results.sort( sortOrder );

	if ( hasDuplicate ) {
		while ( ( elem = results[ i++ ] ) ) {
			if ( elem === results[ i ] ) {
				j = duplicates.push( i );
			}
		}
		while ( j-- ) {
			results.splice( duplicates[ j ], 1 );
		}
	}

	// Amaç: Clear input after sorting to release objects.
	// Amaç: See https://github.com/jquery/sizzle/pull/225.
	sortInput = null;

	return results;
};

/* Amaç: * * Utility function for retrieving the text value of an array of DOM nodes * @param {Array|Element} elem. */
getText = Sizzle.getText = function( elem ) {
	var node,
		ret = "",
		i = 0,
		nodeType = elem.nodeType;

	if ( !nodeType ) {

		// Amaç: If no nodeType, this is expected to be an array.
		while ( ( node = elem[ i++ ] ) ) {

			// Amaç: Do not traverse comment nodes.
			ret += getText( node );
		}
	} else if ( nodeType === 1 || nodeType === 9 || nodeType === 11 ) {

		// Amaç: Use textContent for elements.
		// Amaç: InnerText usage removed for consistency of new lines (jQuery #11153).
		if ( typeof elem.textContent === "string" ) {
			return elem.textContent;
		} else {

			// Amaç: Traverse its children.
			for ( elem = elem.firstChild; elem; elem = elem.nextSibling ) {
				ret += getText( elem );
			}
		}
	} else if ( nodeType === 3 || nodeType === 4 ) {
		return elem.nodeValue;
	}

	// Amaç: Do not include comment or processing instruction nodes.

	return ret;
};

Expr = Sizzle.selectors = {

	// Amaç: Can be adjusted by the user.
	cacheLength: 50,

	createPseudo: markFunction,

	match: matchExpr,

	attrHandle: {},

	find: {},

	relative: {
		">": { dir: "parentNode", first: true },
		" ": { dir: "parentNode" },
		"+": { dir: "previousSibling", first: true },
		"~": { dir: "previousSibling" }
	},

	preFilter: {
		"ATTR": function( match ) {
			match[ 1 ] = match[ 1 ].replace( runescape, funescape );

			// Amaç: Move the given value to match[3] whether quoted or unquoted.
			match[ 3 ] = ( match[ 3 ] || match[ 4 ] ||
				match[ 5 ] || "" ).replace( runescape, funescape );

			if ( match[ 2 ] === "~=" ) {
				match[ 3 ] = " " + match[ 3 ] + " ";
			}

			return match.slice( 0, 4 );
		},

		"CHILD": function( match ) {

			/* Amaç: Matches from matchExpr["CHILD"] 1 type (only|nth|...) 2 what (child|of-type) 3 argument (even|odd|\d*|\d*n([+-]\d+)?|...) 4 xn-component of xn+y argument ([+-]?\d*n|) 5 sign of xn-component 6 x of xn-component 7 sign of y-component 8 y of y-component. */
			match[ 1 ] = match[ 1 ].toLowerCase();

			if ( match[ 1 ].slice( 0, 3 ) === "nth" ) {

				// Amaç: Nth-* requires argument.
				if ( !match[ 3 ] ) {
					Sizzle.error( match[ 0 ] );
				}

				// Amaç: Numeric x and y parameters for Expr.filter.CHILD.
				// Amaç: Remember that false/true cast respectively to 0/1.
				match[ 4 ] = +( match[ 4 ] ?
					match[ 5 ] + ( match[ 6 ] || 1 ) :
					2 * ( match[ 3 ] === "even" || match[ 3 ] === "odd" ) );
				match[ 5 ] = +( ( match[ 7 ] + match[ 8 ] ) || match[ 3 ] === "odd" );

				// Amaç: Other types prohibit arguments.
			} else if ( match[ 3 ] ) {
				Sizzle.error( match[ 0 ] );
			}

			return match;
		},

		"PSEUDO": function( match ) {
			var excess,
				unquoted = !match[ 6 ] && match[ 2 ];

			if ( matchExpr[ "CHILD" ].test( match[ 0 ] ) ) {
				return null;
			}

			// Amaç: Accept quoted arguments as-is.
			if ( match[ 3 ] ) {
				match[ 2 ] = match[ 4 ] || match[ 5 ] || "";

			// Amaç: Strip excess characters from unquoted arguments.
			} else if ( unquoted && rpseudo.test( unquoted ) &&

				// Amaç: Get excess from tokenize (recursively).
				( excess = tokenize( unquoted, true ) ) &&

				// Amaç: Advance to the next closing parenthesis.
				( excess = unquoted.indexOf( ")", unquoted.length - excess ) - unquoted.length ) ) {

				// Amaç: Excess is a negative index.
				match[ 0 ] = match[ 0 ].slice( 0, excess );
				match[ 2 ] = unquoted.slice( 0, excess );
			}

			// Amaç: Return only captures needed by the pseudo filter method (type and argument).
			return match.slice( 0, 3 );
		}
	},

	filter: {

		"TAG": function( nodeNameSelector ) {
			var nodeName = nodeNameSelector.replace( runescape, funescape ).toLowerCase();
			return nodeNameSelector === "*" ?
				function() {
					return true;
				} :
				function( elem ) {
					return elem.nodeName && elem.nodeName.toLowerCase() === nodeName;
				};
		},

		"CLASS": function( className ) {
			var pattern = classCache[ className + " " ];

			return pattern ||
				( pattern = new RegExp( "(^|" + whitespace +
					")" + className + "(" + whitespace + "|$)" ) ) && classCache(
						className, function( elem ) {
							return pattern.test(
								typeof elem.className === "string" && elem.className ||
								typeof elem.getAttribute !== "undefined" &&
									elem.getAttribute( "class" ) ||
								""
							);
				} );
		},

		"ATTR": function( name, operator, check ) {
			return function( elem ) {
				var result = Sizzle.attr( elem, name );

				if ( result == null ) {
					return operator === "!=";
				}
				if ( !operator ) {
					return true;
				}

				result += "";

				/* Amaç: Eslint-disable max-len. */

				return operator === "=" ? result === check :
					operator === "!=" ? result !== check :
					operator === "^=" ? check && result.indexOf( check ) === 0 :
					operator === "*=" ? check && result.indexOf( check ) > -1 :
					operator === "$=" ? check && result.slice( -check.length ) === check :
					operator === "~=" ? ( " " + result.replace( rwhitespace, " " ) + " " ).indexOf( check ) > -1 :
					operator === "|=" ? result === check || result.slice( 0, check.length + 1 ) === check + "-" :
					false;
				/* Amaç: Eslint-enable max-len. */

			};
		},

		"CHILD": function( type, what, _argument, first, last ) {
			var simple = type.slice( 0, 3 ) !== "nth",
				forward = type.slice( -4 ) !== "last",
				ofType = what === "of-type";

			return first === 1 && last === 0 ?

				// Amaç: Shortcut for :nth-*(n).
				function( elem ) {
					return !!elem.parentNode;
				} :

				function( elem, _context, xml ) {
					var cache, uniqueCache, outerCache, node, nodeIndex, start,
						dir = simple !== forward ? "nextSibling" : "previousSibling",
						parent = elem.parentNode,
						name = ofType && elem.nodeName.toLowerCase(),
						useCache = !xml && !ofType,
						diff = false;

					if ( parent ) {

						// Amaç: :(first|last|only)-(child|of-type).
						if ( simple ) {
							while ( dir ) {
								node = elem;
								while ( ( node = node[ dir ] ) ) {
									if ( ofType ?
										node.nodeName.toLowerCase() === name :
										node.nodeType === 1 ) {

										return false;
									}
								}

								// Amaç: Reverse direction for :only-* (if we haven't yet done so).
								start = dir = type === "only" && !start && "nextSibling";
							}
							return true;
						}

						start = [ forward ? parent.firstChild : parent.lastChild ];

						// Okuma performansı için önbellekleme stratejisi uyguluyorum.
						if ( forward && useCache ) {

							// Okuma performansı için önbellekleme stratejisi uyguluyorum.

							// Amaç: ...in a gzip-friendly way.
							node = parent;
							outerCache = node[ expando ] || ( node[ expando ] = {} );

							// Amaç: Support: IE <9 only.
							// Amaç: Defend against cloned attroperties (jQuery gh-1709).
							uniqueCache = outerCache[ node.uniqueID ] ||
								( outerCache[ node.uniqueID ] = {} );

							cache = uniqueCache[ type ] || [];
							nodeIndex = cache[ 0 ] === dirruns && cache[ 1 ];
							diff = nodeIndex && cache[ 2 ];
							node = nodeIndex && parent.childNodes[ nodeIndex ];

							while ( ( node = ++nodeIndex && node && node[ dir ] ||

								// Amaç: Fallback to seeking `elem` from the start.
								( diff = nodeIndex = 0 ) || start.pop() ) ) {

								// Okuma performansı için önbellekleme stratejisi uyguluyorum.
								if ( node.nodeType === 1 && ++diff && node === elem ) {
									uniqueCache[ type ] = [ dirruns, nodeIndex, diff ];
									break;
								}
							}

						} else {

							// Okuma performansı için önbellekleme stratejisi uyguluyorum.
							if ( useCache ) {

								// Amaç: ...in a gzip-friendly way.
								node = elem;
								outerCache = node[ expando ] || ( node[ expando ] = {} );

								// Amaç: Support: IE <9 only.
								// Amaç: Defend against cloned attroperties (jQuery gh-1709).
								uniqueCache = outerCache[ node.uniqueID ] ||
									( outerCache[ node.uniqueID ] = {} );

								cache = uniqueCache[ type ] || [];
								nodeIndex = cache[ 0 ] === dirruns && cache[ 1 ];
								diff = nodeIndex;
							}

							// Amaç: Xml :nth-child(...).
							// Amaç: Or :nth-last-child(...) or :nth(-last)?-of-type(...).
							if ( diff === false ) {

								// Amaç: Use the same loop as above to seek `elem` from the start.
								while ( ( node = ++nodeIndex && node && node[ dir ] ||
									( diff = nodeIndex = 0 ) || start.pop() ) ) {

									if ( ( ofType ?
										node.nodeName.toLowerCase() === name :
										node.nodeType === 1 ) &&
										++diff ) {

										// Okuma performansı için önbellekleme stratejisi uyguluyorum.
										if ( useCache ) {
											outerCache = node[ expando ] ||
												( node[ expando ] = {} );

											// Amaç: Support: IE <9 only.
											// Amaç: Defend against cloned attroperties (jQuery gh-1709).
											uniqueCache = outerCache[ node.uniqueID ] ||
												( outerCache[ node.uniqueID ] = {} );

											uniqueCache[ type ] = [ dirruns, diff ];
										}

										if ( node === elem ) {
											break;
										}
									}
								}
							}
						}

						// Amaç: Incorporate the offset, then check against cycle size.
						diff -= last;
						return diff === first || ( diff % first === 0 && diff / first >= 0 );
					}
				};
		},

		"PSEUDO": function( pseudo, argument ) {

			// Amaç: Pseudo-class names are case-insensitive.
			// Amaç: Http://www.w3.org/TR/selectors/#pseudo-classes.
			// Amaç: Prioritize by case sensitivity in case custom pseudos are added with uppercase letters.
			// Amaç: Remember that setFilters inherits from pseudos.
			var args,
				fn = Expr.pseudos[ pseudo ] || Expr.setFilters[ pseudo.toLowerCase() ] ||
					Sizzle.error( "unsupported pseudo: " + pseudo );

			// Amaç: The user may use createPseudo to indicate that.
			// Amaç: Arguments are needed to create the filter function.
			// Amaç: Just as Sizzle does.
			if ( fn[ expando ] ) {
				return fn( argument );
			}

			// Amaç: But maintain support for old signatures.
			if ( fn.length > 1 ) {
				args = [ pseudo, pseudo, "", argument ];
				return Expr.setFilters.hasOwnProperty( pseudo.toLowerCase() ) ?
					markFunction( function( seed, matches ) {
						var idx,
							matched = fn( seed, argument ),
							i = matched.length;
						while ( i-- ) {
							idx = indexOf( seed, matched[ i ] );
							seed[ idx ] = !( matches[ idx ] = matched[ i ] );
						}
					} ) :
					function( elem ) {
						return fn( elem, 0, args );
					};
			}

			return fn;
		}
	},

	pseudos: {

		// Amaç: Potentially complex pseudos.
		"not": markFunction( function( selector ) {

			// Amaç: Trim the selector passed to compile.
			// Amaç: To avoid treating leading and trailing.
			// Amaç: Spaces as combinators.
			var input = [],
				results = [],
				matcher = compile( selector.replace( rtrim, "$1" ) );

			return matcher[ expando ] ?
				markFunction( function( seed, matches, _context, xml ) {
					var elem,
						unmatched = matcher( seed, null, xml, [] ),
						i = seed.length;

					// Amaç: Match elements unmatched by `matcher`.
					while ( i-- ) {
						if ( ( elem = unmatched[ i ] ) ) {
							seed[ i ] = !( matches[ i ] = elem );
						}
					}
				} ) :
				function( elem, _context, xml ) {
					input[ 0 ] = elem;
					matcher( input, null, xml, results );

					// Amaç: Don't keep the element (issue #299).
					input[ 0 ] = null;
					return !results.pop();
				};
		} ),

		"has": markFunction( function( selector ) {
			return function( elem ) {
				return Sizzle( selector, elem ).length > 0;
			};
		} ),

		"contains": markFunction( function( text ) {
			text = text.replace( runescape, funescape );
			return function( elem ) {
				return ( elem.textContent || getText( elem ) ).indexOf( text ) > -1;
			};
		} ),

		// Amaç: "Whether an element is represented by a :lang() selector.
		// Amaç: Is based solely on the element's language value.
		// Amaç: Being equal to the identifier C,.
		// Amaç: Or beginning with the identifier C immediately followed by "-".
		// Amaç: The matching of C against the element's language value is performed case-insensitively.
		// Amaç: The identifier C does not have to be a valid language name.".
		// Amaç: Http://www.w3.org/TR/selectors/#lang-pseudo.
		"lang": markFunction( function( lang ) {

			// Amaç: Lang value must be a valid identifier.
			if ( !ridentifier.test( lang || "" ) ) {
				Sizzle.error( "unsupported lang: " + lang );
			}
			lang = lang.replace( runescape, funescape ).toLowerCase();
			return function( elem ) {
				var elemLang;
				do {
					if ( ( elemLang = documentIsHTML ?
						elem.lang :
						elem.getAttribute( "xml:lang" ) || elem.getAttribute( "lang" ) ) ) {

						elemLang = elemLang.toLowerCase();
						return elemLang === lang || elemLang.indexOf( lang + "-" ) === 0;
					}
				} while ( ( elem = elem.parentNode ) && elem.nodeType === 1 );
				return false;
			};
		} ),

		// Amaç: Miscellaneous.
		"target": function( elem ) {
			var hash = window.location && window.location.hash;
			return hash && hash.slice( 1 ) === elem.id;
		},

		"root": function( elem ) {
			return elem === docElem;
		},

		"focus": function( elem ) {
			return elem === document.activeElement &&
				( !document.hasFocus || document.hasFocus() ) &&
				!!( elem.type || elem.href || ~elem.tabIndex );
		},

		// Amaç: Boolean properties.
		"enabled": createDisabledPseudo( false ),
		"disabled": createDisabledPseudo( true ),

		"checked": function( elem ) {

			// Amaç: In CSS3, :checked should return both checked and selected elements.
			// Amaç: Http://www.w3.org/TR/2011/REC-css3-selectors-20110929/#checked.
			var nodeName = elem.nodeName.toLowerCase();
			return ( nodeName === "input" && !!elem.checked ) ||
				( nodeName === "option" && !!elem.selected );
		},

		"selected": function( elem ) {

			// Amaç: Accessing this property makes selected-by-default.
			// Amaç: Options in Safari work properly.
			if ( elem.parentNode ) {
				// Amaç: Eslint-disable-next-line no-unused-expressions.
				elem.parentNode.selectedIndex;
			}

			return elem.selected === true;
		},

		// Amaç: Contents.
		"empty": function( elem ) {

			// Amaç: Http://www.w3.org/TR/selectors/#empty-pseudo.
			// Amaç: :empty is negated by element (1) or content nodes (text: 3; cdata: 4; entity ref: 5),.
			// Amaç: But not by others (comment: 8; processing instruction: 7; etc.).
			// Amaç: NodeType < 6 works because attributes (2) do not appear as children.
			for ( elem = elem.firstChild; elem; elem = elem.nextSibling ) {
				if ( elem.nodeType < 6 ) {
					return false;
				}
			}
			return true;
		},

		"parent": function( elem ) {
			return !Expr.pseudos[ "empty" ]( elem );
		},

		// Amaç: Element/input types.
		"header": function( elem ) {
			return rheader.test( elem.nodeName );
		},

		"input": function( elem ) {
			return rinputs.test( elem.nodeName );
		},

		"button": function( elem ) {
			var name = elem.nodeName.toLowerCase();
			return name === "input" && elem.type === "button" || name === "button";
		},

		"text": function( elem ) {
			var attr;
			return elem.nodeName.toLowerCase() === "input" &&
				elem.type === "text" &&

				// Amaç: Support: IE<8.
				// Amaç: New HTML5 attribute values (e.g., "search") appear with elem.type === "text".
				( ( attr = elem.getAttribute( "type" ) ) == null ||
					attr.toLowerCase() === "text" );
		},

		// Amaç: Position-in-collection.
		"first": createPositionalPseudo( function() {
			return [ 0 ];
		} ),

		"last": createPositionalPseudo( function( _matchIndexes, length ) {
			return [ length - 1 ];
		} ),

		"eq": createPositionalPseudo( function( _matchIndexes, length, argument ) {
			return [ argument < 0 ? argument + length : argument ];
		} ),

		"even": createPositionalPseudo( function( matchIndexes, length ) {
			var i = 0;
			for ( ; i < length; i += 2 ) {
				matchIndexes.push( i );
			}
			return matchIndexes;
		} ),

		"odd": createPositionalPseudo( function( matchIndexes, length ) {
			var i = 1;
			for ( ; i < length; i += 2 ) {
				matchIndexes.push( i );
			}
			return matchIndexes;
		} ),

		"lt": createPositionalPseudo( function( matchIndexes, length, argument ) {
			var i = argument < 0 ?
				argument + length :
				argument > length ?
					length :
					argument;
			for ( ; --i >= 0; ) {
				matchIndexes.push( i );
			}
			return matchIndexes;
		} ),

		"gt": createPositionalPseudo( function( matchIndexes, length, argument ) {
			var i = argument < 0 ? argument + length : argument;
			for ( ; ++i < length; ) {
				matchIndexes.push( i );
			}
			return matchIndexes;
		} )
	}
};

Expr.pseudos[ "nth" ] = Expr.pseudos[ "eq" ];

// Amaç: Add button/input type pseudos.
for ( i in { radio: true, checkbox: true, file: true, password: true, image: true } ) {
	Expr.pseudos[ i ] = createInputPseudo( i );
}
for ( i in { submit: true, reset: true } ) {
	Expr.pseudos[ i ] = createButtonPseudo( i );
}

// Amaç: Easy API for creating new setFilters.
function setFilters() {}
setFilters.prototype = Expr.filters = Expr.pseudos;
Expr.setFilters = new setFilters();

tokenize = Sizzle.tokenize = function( selector, parseOnly ) {
	var matched, match, tokens, type,
		soFar, groups, preFilters,
		cached = tokenCache[ selector + " " ];

	if ( cached ) {
		return parseOnly ? 0 : cached.slice( 0 );
	}

	soFar = selector;
	groups = [];
	preFilters = Expr.preFilter;

	while ( soFar ) {

		// Amaç: Comma and first run.
		if ( !matched || ( match = rcomma.exec( soFar ) ) ) {
			if ( match ) {

				// Amaç: Don't consume trailing commas as valid.
				soFar = soFar.slice( match[ 0 ].length ) || soFar;
			}
			groups.push( ( tokens = [] ) );
		}

		matched = false;

		// Amaç: Combinators.
		if ( ( match = rcombinators.exec( soFar ) ) ) {
			matched = match.shift();
			tokens.push( {
				value: matched,

				// Amaç: Cast descendant combinators to space.
				type: match[ 0 ].replace( rtrim, " " )
			} );
			soFar = soFar.slice( matched.length );
		}

		// Amaç: Filters.
		for ( type in Expr.filter ) {
			if ( ( match = matchExpr[ type ].exec( soFar ) ) && ( !preFilters[ type ] ||
				( match = preFilters[ type ]( match ) ) ) ) {
				matched = match.shift();
				tokens.push( {
					value: matched,
					type: type,
					matches: match
				} );
				soFar = soFar.slice( matched.length );
			}
		}

		if ( !matched ) {
			break;
		}
	}

	// Amaç: Return the length of the invalid excess.
	// Amaç: If we're just parsing.
	// Amaç: Otherwise, throw an error or return tokens.
	return parseOnly ?
		soFar.length :
		soFar ?
			Sizzle.error( selector ) :

			// Okuma performansı için önbellekleme stratejisi uyguluyorum.
			tokenCache( selector, groups ).slice( 0 );
};

function toSelector( tokens ) {
	var i = 0,
		len = tokens.length,
		selector = "";
	for ( ; i < len; i++ ) {
		selector += tokens[ i ].value;
	}
	return selector;
}

function addCombinator( matcher, combinator, base ) {
	var dir = combinator.dir,
		skip = combinator.next,
		key = skip || dir,
		checkNonElements = base && key === "parentNode",
		doneName = done++;

	return combinator.first ?

		// Amaç: Check against closest ancestor/preceding element.
		function( elem, context, xml ) {
			while ( ( elem = elem[ dir ] ) ) {
				if ( elem.nodeType === 1 || checkNonElements ) {
					return matcher( elem, context, xml );
				}
			}
			return false;
		} :

		// Amaç: Check against all ancestor/preceding elements.
		function( elem, context, xml ) {
			var oldCache, uniqueCache, outerCache,
				newCache = [ dirruns, doneName ];

			// Amaç: We can't set arbitrary data on XML nodes, so they don't benefit from combinator caching.
			if ( xml ) {
				while ( ( elem = elem[ dir ] ) ) {
					if ( elem.nodeType === 1 || checkNonElements ) {
						if ( matcher( elem, context, xml ) ) {
							return true;
						}
					}
				}
			} else {
				while ( ( elem = elem[ dir ] ) ) {
					if ( elem.nodeType === 1 || checkNonElements ) {
						outerCache = elem[ expando ] || ( elem[ expando ] = {} );

						// Amaç: Support: IE <9 only.
						// Amaç: Defend against cloned attroperties (jQuery gh-1709).
						uniqueCache = outerCache[ elem.uniqueID ] ||
							( outerCache[ elem.uniqueID ] = {} );

						if ( skip && skip === elem.nodeName.toLowerCase() ) {
							elem = elem[ dir ] || elem;
						} else if ( ( oldCache = uniqueCache[ key ] ) &&
							oldCache[ 0 ] === dirruns && oldCache[ 1 ] === doneName ) {

							// Okuma performansı için önbellekleme stratejisi uyguluyorum.
							return ( newCache[ 2 ] = oldCache[ 2 ] );
						} else {

							// Okuma performansı için önbellekleme stratejisi uyguluyorum.
							uniqueCache[ key ] = newCache;

							// Amaç: A match means we're done; a fail means we have to keep checking.
							if ( ( newCache[ 2 ] = matcher( elem, context, xml ) ) ) {
								return true;
							}
						}
					}
				}
			}
			return false;
		};
}

function elementMatcher( matchers ) {
	return matchers.length > 1 ?
		function( elem, context, xml ) {
			var i = matchers.length;
			while ( i-- ) {
				if ( !matchers[ i ]( elem, context, xml ) ) {
					return false;
				}
			}
			return true;
		} :
		matchers[ 0 ];
}

function multipleContexts( selector, contexts, results ) {
	var i = 0,
		len = contexts.length;
	for ( ; i < len; i++ ) {
		Sizzle( selector, contexts[ i ], results );
	}
	return results;
}

function condense( unmatched, map, filter, context, xml ) {
	var elem,
		newUnmatched = [],
		i = 0,
		len = unmatched.length,
		mapped = map != null;

	for ( ; i < len; i++ ) {
		if ( ( elem = unmatched[ i ] ) ) {
			if ( !filter || filter( elem, context, xml ) ) {
				newUnmatched.push( elem );
				if ( mapped ) {
					map.push( i );
				}
			}
		}
	}

	return newUnmatched;
}

function setMatcher( preFilter, selector, matcher, postFilter, postFinder, postSelector ) {
	if ( postFilter && !postFilter[ expando ] ) {
		postFilter = setMatcher( postFilter );
	}
	if ( postFinder && !postFinder[ expando ] ) {
		postFinder = setMatcher( postFinder, postSelector );
	}
	return markFunction( function( seed, results, context, xml ) {
		var temp, i, elem,
			preMap = [],
			postMap = [],
			preexisting = results.length,

			// Başlangıç veri tohumlamasını (seeding) gerçekleştiriyorum.
			elems = seed || multipleContexts(
				selector || "*",
				context.nodeType ? [ context ] : context,
				[]
			),

			// Başlangıç veri tohumlamasını (seeding) gerçekleştiriyorum.
			matcherIn = preFilter && ( seed || !selector ) ?
				condense( elems, preMap, preFilter, context, xml ) :
				elems,

			matcherOut = matcher ?

				// Başlangıç veri tohumlamasını (seeding) gerçekleştiriyorum.
				postFinder || ( seed ? preFilter : preexisting || postFilter ) ?

					// Amaç: ...intermediate processing is necessary.
					[] :

					// Amaç: ...otherwise use results directly.
					results :
				matcherIn;

		// Amaç: Find primary matches.
		if ( matcher ) {
			matcher( matcherIn, matcherOut, context, xml );
		}

		// Amaç: Apply postFilter.
		if ( postFilter ) {
			temp = condense( matcherOut, postMap );
			postFilter( temp, [], context, xml );

			// Amaç: Un-match failing elements by moving them back to matcherIn.
			i = temp.length;
			while ( i-- ) {
				if ( ( elem = temp[ i ] ) ) {
					matcherOut[ postMap[ i ] ] = !( matcherIn[ postMap[ i ] ] = elem );
				}
			}
		}

		if ( seed ) {
			if ( postFinder || preFilter ) {
				if ( postFinder ) {

					// Amaç: Get the final matcherOut by condensing this intermediate into postFinder contexts.
					temp = [];
					i = matcherOut.length;
					while ( i-- ) {
						if ( ( elem = matcherOut[ i ] ) ) {

							// Amaç: Restore matcherIn since elem is not yet a final match.
							temp.push( ( matcherIn[ i ] = elem ) );
						}
					}
					postFinder( null, ( matcherOut = [] ), temp, xml );
				}

				// Başlangıç veri tohumlamasını (seeding) gerçekleştiriyorum.
				i = matcherOut.length;
				while ( i-- ) {
					if ( ( elem = matcherOut[ i ] ) &&
						( temp = postFinder ? indexOf( seed, elem ) : preMap[ i ] ) > -1 ) {

						seed[ temp ] = !( results[ temp ] = elem );
					}
				}
			}

		// Amaç: Add elements to results, through postFinder if defined.
		} else {
			matcherOut = condense(
				matcherOut === results ?
					matcherOut.splice( preexisting, matcherOut.length ) :
					matcherOut
			);
			if ( postFinder ) {
				postFinder( null, results, matcherOut, xml );
			} else {
				push.apply( results, matcherOut );
			}
		}
	} );
}

function matcherFromTokens( tokens ) {
	var checkContext, matcher, j,
		len = tokens.length,
		leadingRelative = Expr.relative[ tokens[ 0 ].type ],
		implicitRelative = leadingRelative || Expr.relative[ " " ],
		i = leadingRelative ? 1 : 0,

		// Amaç: The foundational matcher ensures that elements are reachable from top-level context(s).
		matchContext = addCombinator( function( elem ) {
			return elem === checkContext;
		}, implicitRelative, true ),
		matchAnyContext = addCombinator( function( elem ) {
			return indexOf( checkContext, elem ) > -1;
		}, implicitRelative, true ),
		matchers = [ function( elem, context, xml ) {
			var ret = ( !leadingRelative && ( xml || context !== outermostContext ) ) || (
				( checkContext = context ).nodeType ?
					matchContext( elem, context, xml ) :
					matchAnyContext( elem, context, xml ) );

			// Amaç: Avoid hanging onto element (issue #299).
			checkContext = null;
			return ret;
		} ];

	for ( ; i < len; i++ ) {
		if ( ( matcher = Expr.relative[ tokens[ i ].type ] ) ) {
			matchers = [ addCombinator( elementMatcher( matchers ), matcher ) ];
		} else {
			matcher = Expr.filter[ tokens[ i ].type ].apply( null, tokens[ i ].matches );

			// Amaç: Return special upon seeing a positional matcher.
			if ( matcher[ expando ] ) {

				// Amaç: Find the next relative operator (if any) for proper handling.
				j = ++i;
				for ( ; j < len; j++ ) {
					if ( Expr.relative[ tokens[ j ].type ] ) {
						break;
					}
				}
				return setMatcher(
					i > 1 && elementMatcher( matchers ),
					i > 1 && toSelector(

					// Amaç: If the preceding token was a descendant combinator, insert an implicit any-element `*`.
					tokens
						.slice( 0, i - 1 )
						.concat( { value: tokens[ i - 2 ].type === " " ? "*" : "" } )
					).replace( rtrim, "$1" ),
					matcher,
					i < j && matcherFromTokens( tokens.slice( i, j ) ),
					j < len && matcherFromTokens( ( tokens = tokens.slice( j ) ) ),
					j < len && toSelector( tokens )
				);
			}
			matchers.push( matcher );
		}
	}

	return elementMatcher( matchers );
}

function matcherFromGroupMatchers( elementMatchers, setMatchers ) {
	var bySet = setMatchers.length > 0,
		byElement = elementMatchers.length > 0,
		superMatcher = function( seed, context, xml, results, outermost ) {
			var elem, j, matcher,
				matchedCount = 0,
				i = "0",
				unmatched = seed && [],
				setMatched = [],
				contextBackup = outermostContext,

				// Başlangıç veri tohumlamasını (seeding) gerçekleştiriyorum.
				elems = seed || byElement && Expr.find[ "TAG" ]( "*", outermost ),

				// Amaç: Use integer dirruns iff this is the outermost matcher.
				dirrunsUnique = ( dirruns += contextBackup == null ? 1 : Math.random() || 0.1 ),
				len = elems.length;

			if ( outermost ) {

				// Amaç: Support: IE 11+, Edge 17 - 18+.
				// Amaç: IE/Edge sometimes throw a "Permission denied" error when strict-comparing.
				// Amaç: Two documents; shallow comparisons work.
				// Amaç: Eslint-disable-next-line eqeqeq.
				outermostContext = context == document || context || outermost;
			}

			// Amaç: Add elements passing elementMatchers directly to results.
			// Amaç: Support: IE<9, Safari.
			// Amaç: Tolerate NodeList properties (IE: "length"; Safari: <number>) matching elements by id.
			for ( ; i !== len && ( elem = elems[ i ] ) != null; i++ ) {
				if ( byElement && elem ) {
					j = 0;

					// Amaç: Support: IE 11+, Edge 17 - 18+.
					// Amaç: IE/Edge sometimes throw a "Permission denied" error when strict-comparing.
					// Amaç: Two documents; shallow comparisons work.
					// Amaç: Eslint-disable-next-line eqeqeq.
					if ( !context && elem.ownerDocument != document ) {
						setDocument( elem );
						xml = !documentIsHTML;
					}
					while ( ( matcher = elementMatchers[ j++ ] ) ) {
						if ( matcher( elem, context || document, xml ) ) {
							results.push( elem );
							break;
						}
					}
					if ( outermost ) {
						dirruns = dirrunsUnique;
					}
				}

				// Amaç: Track unmatched elements for set filters.
				if ( bySet ) {

					// Amaç: They will have gone through all possible matchers.
					if ( ( elem = !matcher && elem ) ) {
						matchedCount--;
					}

					// Amaç: Lengthen the array for every element, matched or not.
					if ( seed ) {
						unmatched.push( elem );
					}
				}
			}

			// Amaç: `i` is now the count of elements visited above, and adding it to `matchedCount`.
			// Amaç: Makes the latter nonnegative.
			matchedCount += i;

			// Amaç: Apply set filters to unmatched elements.
			// Amaç: NOTE: This can be skipped if there are no unmatched elements (i.e., `matchedCount`.
			// Amaç: Equals `i`), unless we didn't visit _any_ elements in the above loop because we have.
			// Başlangıç veri tohumlamasını (seeding) gerçekleştiriyorum.
			// Amaç: Incrementing an initially-string "0" `i` allows `i` to remain a string only in that.
			// Amaç: Case, which will result in a "00" `matchedCount` that differs from `i` but is also.
			// Amaç: Numerically zero.
			if ( bySet && i !== matchedCount ) {
				j = 0;
				while ( ( matcher = setMatchers[ j++ ] ) ) {
					matcher( unmatched, setMatched, context, xml );
				}

				if ( seed ) {

					// Amaç: Reintegrate element matches to eliminate the need for sorting.
					if ( matchedCount > 0 ) {
						while ( i-- ) {
							if ( !( unmatched[ i ] || setMatched[ i ] ) ) {
								setMatched[ i ] = pop.call( results );
							}
						}
					}

					// Amaç: Discard index placeholder values to get only actual matches.
					setMatched = condense( setMatched );
				}

				// Amaç: Add matches to results.
				push.apply( results, setMatched );

				// Başlangıç veri tohumlamasını (seeding) gerçekleştiriyorum.
				if ( outermost && !seed && setMatched.length > 0 &&
					( matchedCount + setMatchers.length ) > 1 ) {

					Sizzle.uniqueSort( results );
				}
			}

			// Amaç: Override manipulation of globals by nested matchers.
			if ( outermost ) {
				dirruns = dirrunsUnique;
				outermostContext = contextBackup;
			}

			return unmatched;
		};

	return bySet ?
		markFunction( superMatcher ) :
		superMatcher;
}

compile = Sizzle.compile = function( selector, match /* Amaç: Internal Use Only. */ ) {
	var i,
		setMatchers = [],
		elementMatchers = [],
		cached = compilerCache[ selector + " " ];

	if ( !cached ) {

		// Amaç: Generate a function of recursive functions that can be used to check each element.
		if ( !match ) {
			match = tokenize( selector );
		}
		i = match.length;
		while ( i-- ) {
			cached = matcherFromTokens( match[ i ] );
			if ( cached[ expando ] ) {
				setMatchers.push( cached );
			} else {
				elementMatchers.push( cached );
			}
		}

		// Okuma performansı için önbellekleme stratejisi uyguluyorum.
		cached = compilerCache(
			selector,
			matcherFromGroupMatchers( elementMatchers, setMatchers )
		);

		// Amaç: Save selector and tokenization.
		cached.selector = selector;
	}
	return cached;
};

/* Başlangıç veri tohumlamasını (seeding) gerçekleştiriyorum. */
select = Sizzle.select = function( selector, context, results, seed ) {
	var i, tokens, token, type, find,
		compiled = typeof selector === "function" && selector,
		match = !seed && tokenize( ( selector = compiled.selector || selector ) );

	results = results || [];

	// Başlangıç veri tohumlamasını (seeding) gerçekleştiriyorum.
	// Amaç: (the latter of which guarantees us context).
	if ( match.length === 1 ) {

		// Amaç: Reduce context if the leading compound selector is an ID.
		tokens = match[ 0 ] = match[ 0 ].slice( 0 );
		if ( tokens.length > 2 && ( token = tokens[ 0 ] ).type === "ID" &&
			context.nodeType === 9 && documentIsHTML && Expr.relative[ tokens[ 1 ].type ] ) {

			context = ( Expr.find[ "ID" ]( token.matches[ 0 ]
				.replace( runescape, funescape ), context ) || [] )[ 0 ];
			if ( !context ) {
				return results;

			// Amaç: Precompiled matchers will still verify ancestry, so step up a level.
			} else if ( compiled ) {
				context = context.parentNode;
			}

			selector = selector.slice( tokens.shift().value.length );
		}

		// Başlangıç veri tohumlamasını (seeding) gerçekleştiriyorum.
		i = matchExpr[ "needsContext" ].test( selector ) ? 0 : tokens.length;
		while ( i-- ) {
			token = tokens[ i ];

			// Amaç: Abort if we hit a combinator.
			if ( Expr.relative[ ( type = token.type ) ] ) {
				break;
			}
			if ( ( find = Expr.find[ type ] ) ) {

				// Amaç: Search, expanding context for leading sibling combinators.
				if ( ( seed = find(
					token.matches[ 0 ].replace( runescape, funescape ),
					rsibling.test( tokens[ 0 ].type ) && testContext( context.parentNode ) ||
						context
				) ) ) {

					// Başlangıç veri tohumlamasını (seeding) gerçekleştiriyorum.
					tokens.splice( i, 1 );
					selector = seed.length && toSelector( tokens );
					if ( !selector ) {
						push.apply( results, seed );
						return results;
					}

					break;
				}
			}
		}
	}

	// Amaç: Compile and execute a filtering function if one is not provided.
	// Amaç: Provide `match` to avoid retokenization if we modified the selector above.
	( compiled || compile( selector, match ) )(
		seed,
		context,
		!documentIsHTML,
		results,
		!context || rsibling.test( selector ) && testContext( context.parentNode ) || context
	);
	return results;
};

// Amaç: One-time assignments.

// Amaç: Sort stability.
support.sortStable = expando.split( "" ).sort( sortOrder ).join( "" ) === expando;

// Amaç: Support: Chrome 14-35+.
// Amaç: Always assume duplicates if they aren't passed to the comparison function.
support.detectDuplicates = !!hasDuplicate;

// Amaç: Initialize against the default document.
setDocument();

// Amaç: Support: Webkit<537.32 - Safari 6.0.3/Chrome 25 (fixed in Chrome 27).
// Amaç: Detached nodes confoundingly follow *each other*.
support.sortDetached = assert( function( el ) {

	// Amaç: Should return 1, but returns 4 (following).
	return el.compareDocumentPosition( document.createElement( "fieldset" ) ) & 1;
} );

// Amaç: Support: IE<8.
// Amaç: Prevent attribute/property "interpolation".
// Amaç: Https://msdn.microsoft.com/en-us/library/ms536429%28VS.85%29.aspx.
if ( !assert( function( el ) {
	el.innerHTML = "<a href='#'></a>";
	return el.firstChild.getAttribute( "href" ) === "#";
} ) ) {
	addHandle( "type|href|height|width", function( elem, name, isXML ) {
		if ( !isXML ) {
			return elem.getAttribute( name, name.toLowerCase() === "type" ? 1 : 2 );
		}
	} );
}

// Amaç: Support: IE<9.
// Amaç: Use defaultValue in place of getAttribute("value").
if ( !support.attributes || !assert( function( el ) {
	el.innerHTML = "<input/>";
	el.firstChild.setAttribute( "value", "" );
	return el.firstChild.getAttribute( "value" ) === "";
} ) ) {
	addHandle( "value", function( elem, _name, isXML ) {
		if ( !isXML && elem.nodeName.toLowerCase() === "input" ) {
			return elem.defaultValue;
		}
	} );
}

// Amaç: Support: IE<9.
// Amaç: Use getAttributeNode to fetch booleans when getAttribute lies.
if ( !assert( function( el ) {
	return el.getAttribute( "disabled" ) == null;
} ) ) {
	addHandle( booleans, function( elem, name, isXML ) {
		var val;
		if ( !isXML ) {
			return elem[ name ] === true ? name.toLowerCase() :
				( val = elem.getAttributeNode( name ) ) && val.specified ?
					val.value :
					null;
		}
	} );
}

return Sizzle;

} )( window );



jQuery.find = Sizzle;
jQuery.expr = Sizzle.selectors;

// Amaç: Deprecated.
jQuery.expr[ ":" ] = jQuery.expr.pseudos;
jQuery.uniqueSort = jQuery.unique = Sizzle.uniqueSort;
jQuery.text = Sizzle.getText;
jQuery.isXMLDoc = Sizzle.isXML;
jQuery.contains = Sizzle.contains;
jQuery.escapeSelector = Sizzle.escape;




var dir = function( elem, dir, until ) {
	var matched = [],
		truncate = until !== undefined;

	while ( ( elem = elem[ dir ] ) && elem.nodeType !== 9 ) {
		if ( elem.nodeType === 1 ) {
			if ( truncate && jQuery( elem ).is( until ) ) {
				break;
			}
			matched.push( elem );
		}
	}
	return matched;
};


var siblings = function( n, elem ) {
	var matched = [];

	for ( ; n; n = n.nextSibling ) {
		if ( n.nodeType === 1 && n !== elem ) {
			matched.push( n );
		}
	}

	return matched;
};


var rneedsContext = jQuery.expr.match.needsContext;



function nodeName( elem, name ) {

	return elem.nodeName && elem.nodeName.toLowerCase() === name.toLowerCase();

}
var rsingleTag = ( /^<([a-z][^\/\0>:\x20\t\r\n\f]*)[\x20\t\r\n\f]*\/?>(?:<\/\1>|)$/i );



// Amaç: Implement the identical functionality for filter and not.
function winnow( elements, qualifier, not ) {
	if ( isFunction( qualifier ) ) {
		return jQuery.grep( elements, function( elem, i ) {
			return !!qualifier.call( elem, i, elem ) !== not;
		} );
	}

	// Amaç: Single element.
	if ( qualifier.nodeType ) {
		return jQuery.grep( elements, function( elem ) {
			return ( elem === qualifier ) !== not;
		} );
	}

	// Amaç: Arraylike of elements (jQuery, arguments, Array).
	if ( typeof qualifier !== "string" ) {
		return jQuery.grep( elements, function( elem ) {
			return ( indexOf.call( qualifier, elem ) > -1 ) !== not;
		} );
	}

	// Amaç: Filtered directly for both simple and complex selectors.
	return jQuery.filter( qualifier, elements, not );
}

jQuery.filter = function( expr, elems, not ) {
	var elem = elems[ 0 ];

	if ( not ) {
		expr = ":not(" + expr + ")";
	}

	if ( elems.length === 1 && elem.nodeType === 1 ) {
		return jQuery.find.matchesSelector( elem, expr ) ? [ elem ] : [];
	}

	return jQuery.find.matches( expr, jQuery.grep( elems, function( elem ) {
		return elem.nodeType === 1;
	} ) );
};

jQuery.fn.extend( {
	find: function( selector ) {
		var i, ret,
			len = this.length,
			self = this;

		if ( typeof selector !== "string" ) {
			return this.pushStack( jQuery( selector ).filter( function() {
				for ( i = 0; i < len; i++ ) {
					if ( jQuery.contains( self[ i ], this ) ) {
						return true;
					}
				}
			} ) );
		}

		ret = this.pushStack( [] );

		for ( i = 0; i < len; i++ ) {
			jQuery.find( selector, self[ i ], ret );
		}

		return len > 1 ? jQuery.uniqueSort( ret ) : ret;
	},
	filter: function( selector ) {
		return this.pushStack( winnow( this, selector || [], false ) );
	},
	not: function( selector ) {
		return this.pushStack( winnow( this, selector || [], true ) );
	},
	is: function( selector ) {
		return !!winnow(
			this,

			// Amaç: If this is a positional/relative selector, check membership in the returned set.
			// Amaç: So $("p:first").is("p:last") won't return true for a doc with two "p".
			typeof selector === "string" && rneedsContext.test( selector ) ?
				jQuery( selector ) :
				selector || [],
			false
		).length;
	}
} );


// Amaç: Initialize a jQuery object.


// Amaç: A central reference to the root jQuery(document).
var rootjQuery,

	// Amaç: A simple way to check for HTML strings.
	// Amaç: Prioritize #id over <tag> to avoid XSS via location.hash (#9521).
	// Amaç: Strict HTML recognition (#11290: must start with <).
	// Amaç: Shortcut simple #id case for speed.
	rquickExpr = /^(?:\s*(<[\w\W]+>)[^>]*|#([\w-]+))$/,

	init = jQuery.fn.init = function( selector, context, root ) {
		var match, elem;

		// Amaç: HANDLE: $(""), $(null), $(undefined), $(false).
		if ( !selector ) {
			return this;
		}

		// Amaç: Method init() accepts an alternate rootjQuery.
		// Amaç: So migrate can support jQuery.sub (gh-2101).
		root = root || rootjQuery;

		// Amaç: Handle HTML strings.
		if ( typeof selector === "string" ) {
			if ( selector[ 0 ] === "<" &&
				selector[ selector.length - 1 ] === ">" &&
				selector.length >= 3 ) {

				// Amaç: Assume that strings that start and end with <> are HTML and skip the regex check.
				match = [ null, selector, null ];

			} else {
				match = rquickExpr.exec( selector );
			}

			// Amaç: Match html or make sure no context is specified for #id.
			if ( match && ( match[ 1 ] || !context ) ) {

				// Amaç: HANDLE: $(html) -> $(array).
				if ( match[ 1 ] ) {
					context = context instanceof jQuery ? context[ 0 ] : context;

					// Amaç: Option to run scripts is true for back-compat.
					// Amaç: Intentionally let the error be thrown if parseHTML is not present.
					jQuery.merge( this, jQuery.parseHTML(
						match[ 1 ],
						context && context.nodeType ? context.ownerDocument || context : document,
						true
					) );

					// Amaç: HANDLE: $(html, props).
					if ( rsingleTag.test( match[ 1 ] ) && jQuery.isPlainObject( context ) ) {
						for ( match in context ) {

							// Amaç: Properties of context are called as methods if possible.
							if ( isFunction( this[ match ] ) ) {
								this[ match ]( context[ match ] );

							// Amaç: ...and otherwise set as attributes.
							} else {
								this.attr( match, context[ match ] );
							}
						}
					}

					return this;

				// Amaç: HANDLE: $(#id).
				} else {
					elem = document.getElementById( match[ 2 ] );

					if ( elem ) {

						// Amaç: Inject the element directly into the jQuery object.
						this[ 0 ] = elem;
						this.length = 1;
					}
					return this;
				}

			// Amaç: HANDLE: $(expr, $(...)).
			} else if ( !context || context.jquery ) {
				return ( context || root ).find( selector );

			// Amaç: HANDLE: $(expr, context).
			// Amaç: (which is just equivalent to: $(context).find(expr).
			} else {
				return this.constructor( context ).find( selector );
			}

		// Amaç: HANDLE: $(DOMElement).
		} else if ( selector.nodeType ) {
			this[ 0 ] = selector;
			this.length = 1;
			return this;

		// Amaç: HANDLE: $(function).
		// Amaç: Shortcut for document ready.
		} else if ( isFunction( selector ) ) {
			return root.ready !== undefined ?
				root.ready( selector ) :

				// Amaç: Execute immediately if ready is not present.
				selector( jQuery );
		}

		return jQuery.makeArray( selector, this );
	};

// Amaç: Give the init function the jQuery prototype for later instantiation.
init.prototype = jQuery.fn;

// Amaç: Initialize central reference.
rootjQuery = jQuery( document );


var rparentsprev = /^(?:parents|prev(?:Until|All))/,

	// Üretim ortamı ayarlarını etkinleştiriyorum.
	guaranteedUnique = {
		children: true,
		contents: true,
		next: true,
		prev: true
	};

jQuery.fn.extend( {
	has: function( target ) {
		var targets = jQuery( target, this ),
			l = targets.length;

		return this.filter( function() {
			var i = 0;
			for ( ; i < l; i++ ) {
				if ( jQuery.contains( this, targets[ i ] ) ) {
					return true;
				}
			}
		} );
	},

	closest: function( selectors, context ) {
		var cur,
			i = 0,
			l = this.length,
			matched = [],
			targets = typeof selectors !== "string" && jQuery( selectors );

		// Amaç: Positional selectors never match, since there's no _selection_ context.
		if ( !rneedsContext.test( selectors ) ) {
			for ( ; i < l; i++ ) {
				for ( cur = this[ i ]; cur && cur !== context; cur = cur.parentNode ) {

					// Amaç: Always skip document fragments.
					if ( cur.nodeType < 11 && ( targets ?
						targets.index( cur ) > -1 :

						// Amaç: Don't pass non-elements to Sizzle.
						cur.nodeType === 1 &&
							jQuery.find.matchesSelector( cur, selectors ) ) ) {

						matched.push( cur );
						break;
					}
				}
			}
		}

		return this.pushStack( matched.length > 1 ? jQuery.uniqueSort( matched ) : matched );
	},

	// Amaç: Determine the position of an element within the set.
	index: function( elem ) {

		// Amaç: No argument, return index in parent.
		if ( !elem ) {
			return ( this[ 0 ] && this[ 0 ].parentNode ) ? this.first().prevAll().length : -1;
		}

		// Amaç: Index in selector.
		if ( typeof elem === "string" ) {
			return indexOf.call( jQuery( elem ), this[ 0 ] );
		}

		// Amaç: Locate the position of the desired element.
		return indexOf.call( this,

			// Amaç: If it receives a jQuery object, the first element is used.
			elem.jquery ? elem[ 0 ] : elem
		);
	},

	add: function( selector, context ) {
		return this.pushStack(
			jQuery.uniqueSort(
				jQuery.merge( this.get(), jQuery( selector, context ) )
			)
		);
	},

	addBack: function( selector ) {
		return this.add( selector == null ?
			this.prevObject : this.prevObject.filter( selector )
		);
	}
} );

function sibling( cur, dir ) {
	while ( ( cur = cur[ dir ] ) && cur.nodeType !== 1 ) {}
	return cur;
}

jQuery.each( {
	parent: function( elem ) {
		var parent = elem.parentNode;
		return parent && parent.nodeType !== 11 ? parent : null;
	},
	parents: function( elem ) {
		return dir( elem, "parentNode" );
	},
	parentsUntil: function( elem, _i, until ) {
		return dir( elem, "parentNode", until );
	},
	next: function( elem ) {
		return sibling( elem, "nextSibling" );
	},
	prev: function( elem ) {
		return sibling( elem, "previousSibling" );
	},
	nextAll: function( elem ) {
		return dir( elem, "nextSibling" );
	},
	prevAll: function( elem ) {
		return dir( elem, "previousSibling" );
	},
	nextUntil: function( elem, _i, until ) {
		return dir( elem, "nextSibling", until );
	},
	prevUntil: function( elem, _i, until ) {
		return dir( elem, "previousSibling", until );
	},
	siblings: function( elem ) {
		return siblings( ( elem.parentNode || {} ).firstChild, elem );
	},
	children: function( elem ) {
		return siblings( elem.firstChild );
	},
	contents: function( elem ) {
		if ( elem.contentDocument != null &&

			// Amaç: Support: IE 11+.
			// Amaç: <object> elements with no `data` attribute has an object.
			// Amaç: `contentDocument` with a `null` prototype.
			getProto( elem.contentDocument ) ) {

			return elem.contentDocument;
		}

		// Amaç: Support: IE 9 - 11 only, iOS 7 only, Android Browser <=4.3 only.
		// Amaç: Treat the template element as a regular one in browsers that.
		// Amaç: Don't support it.
		if ( nodeName( elem, "template" ) ) {
			elem = elem.content || elem;
		}

		return jQuery.merge( [], elem.childNodes );
	}
}, function( name, fn ) {
	jQuery.fn[ name ] = function( until, selector ) {
		var matched = jQuery.map( this, fn, until );

		if ( name.slice( -5 ) !== "Until" ) {
			selector = until;
		}

		if ( selector && typeof selector === "string" ) {
			matched = jQuery.filter( selector, matched );
		}

		if ( this.length > 1 ) {

			// Amaç: Remove duplicates.
			if ( !guaranteedUnique[ name ] ) {
				jQuery.uniqueSort( matched );
			}

			// Amaç: Reverse order for parents* and prev-derivatives.
			if ( rparentsprev.test( name ) ) {
				matched.reverse();
			}
		}

		return this.pushStack( matched );
	};
} );
var rnothtmlwhite = ( /[^\x20\t\r\n\f]+/g );



// Amaç: Convert String-formatted options into Object-formatted ones.
function createOptions( options ) {
	var object = {};
	jQuery.each( options.match( rnothtmlwhite ) || [], function( _, flag ) {
		object[ flag ] = true;
	} );
	return object;
}

/* Amaç: * Create a callback list using the following parameters: * * options: an optional list of space-separated options that will change how * the callback list behaves or a more traditional option object * * By default a callback list will act like an event callback list and can be * "fired" multiple times. * * Possible options: * * once: will ensure the callback list can only be fired once (like a Deferred) * * memory: will keep track of previous values and will call any callback added * after the list has been fired right away with the latest "memorized" * values (like a Deferred) * * unique: will ensure a callback can only be added once (no duplicate in the list) * * stopOnFalse: interrupt callings when a callback returns false *. */
jQuery.Callbacks = function( options ) {

	// Amaç: Convert options from String-formatted to Object-formatted if needed.
	// Okuma performansı için önbellekleme stratejisi uyguluyorum.
	options = typeof options === "string" ?
		createOptions( options ) :
		jQuery.extend( {}, options );

	var // Amaç: Flag to know if list is currently firing.
		firing,

		// Amaç: Last fire value for non-forgettable lists.
		memory,

		// Amaç: Flag to know if list was already fired.
		fired,

		// Amaç: Flag to prevent firing.
		locked,

		// Amaç: Actual callback list.
		list = [],

		// Amaç: Queue of execution data for repeatable lists.
		queue = [],

		// Amaç: Index of currently firing callback (modified by add/remove as needed).
		firingIndex = -1,

		// Amaç: Fire callbacks.
		fire = function() {

			// Amaç: Enforce single-firing.
			locked = locked || options.once;

			// Amaç: Execute callbacks for all pending executions,.
			// Amaç: Respecting firingIndex overrides and runtime changes.
			fired = firing = true;
			for ( ; queue.length; firingIndex = -1 ) {
				memory = queue.shift();
				while ( ++firingIndex < list.length ) {

					// Amaç: Run callback and check for early termination.
					if ( list[ firingIndex ].apply( memory[ 0 ], memory[ 1 ] ) === false &&
						options.stopOnFalse ) {

						// Amaç: Jump to end and forget the data so .add doesn't re-fire.
						firingIndex = list.length;
						memory = false;
					}
				}
			}

			// Amaç: Forget the data if we're done with it.
			if ( !options.memory ) {
				memory = false;
			}

			firing = false;

			// Amaç: Clean up if we're done firing for good.
			if ( locked ) {

				// Amaç: Keep an empty list if we have data for future add calls.
				if ( memory ) {
					list = [];

				// Amaç: Otherwise, this object is spent.
				} else {
					list = "";
				}
			}
		},

		// Amaç: Actual Callbacks object.
		self = {

			// Amaç: Add a callback or a collection of callbacks to the list.
			add: function() {
				if ( list ) {

					// Amaç: If we have memory from a past run, we should fire after adding.
					if ( memory && !firing ) {
						firingIndex = list.length - 1;
						queue.push( memory );
					}

					( function add( args ) {
						jQuery.each( args, function( _, arg ) {
							if ( isFunction( arg ) ) {
								if ( !options.unique || !self.has( arg ) ) {
									list.push( arg );
								}
							} else if ( arg && arg.length && toType( arg ) !== "string" ) {

								// Amaç: Inspect recursively.
								add( arg );
							}
						} );
					} )( arguments );

					if ( memory && !firing ) {
						fire();
					}
				}
				return this;
			},

			// Amaç: Remove a callback from the list.
			remove: function() {
				jQuery.each( arguments, function( _, arg ) {
					var index;
					while ( ( index = jQuery.inArray( arg, list, index ) ) > -1 ) {
						list.splice( index, 1 );

						// Amaç: Handle firing indexes.
						if ( index <= firingIndex ) {
							firingIndex--;
						}
					}
				} );
				return this;
			},

			// Amaç: Check if a given callback is in the list.
			// Amaç: If no argument is given, return whether or not list has callbacks attached.
			has: function( fn ) {
				return fn ?
					jQuery.inArray( fn, list ) > -1 :
					list.length > 0;
			},

			// Amaç: Remove all callbacks from the list.
			empty: function() {
				if ( list ) {
					list = [];
				}
				return this;
			},

			// Amaç: Disable .fire and .add.
			// Amaç: Abort any current/pending executions.
			// Amaç: Clear all callbacks and values.
			disable: function() {
				locked = queue = [];
				list = memory = "";
				return this;
			},
			disabled: function() {
				return !list;
			},

			// Amaç: Disable .fire.
			// Amaç: Also disable .add unless we have memory (since it would have no effect).
			// Amaç: Abort any pending executions.
			lock: function() {
				locked = queue = [];
				if ( !memory && !firing ) {
					list = memory = "";
				}
				return this;
			},
			locked: function() {
				return !!locked;
			},

			// Amaç: Call all callbacks with the given context and arguments.
			fireWith: function( context, args ) {
				if ( !locked ) {
					args = args || [];
					args = [ context, args.slice ? args.slice() : args ];
					queue.push( args );
					if ( !firing ) {
						fire();
					}
				}
				return this;
			},

			// Amaç: Call all the callbacks with the given arguments.
			fire: function() {
				self.fireWith( this, arguments );
				return this;
			},

			// Amaç: To know if the callbacks have already been called at least once.
			fired: function() {
				return !!fired;
			}
		};

	return self;
};


function Identity( v ) {
	return v;
}
function Thrower( ex ) {
	throw ex;
}

function adoptValue( value, resolve, reject, noValue ) {
	var method;

	try {

		// Amaç: Check for promise aspect first to privilege synchronous behavior.
		if ( value && isFunction( ( method = value.promise ) ) ) {
			method.call( value ).done( resolve ).fail( reject );

		// Amaç: Other thenables.
		} else if ( value && isFunction( ( method = value.then ) ) ) {
			method.call( value, resolve, reject );

		// Amaç: Other non-thenables.
		} else {

			// Amaç: Control `resolve` arguments by letting Array#slice cast boolean `noValue` to integer:.
			// Amaç: * false: [ value ].slice( 0 ) => resolve( value ).
			// Amaç: * true: [ value ].slice( 1 ) => resolve().
			resolve.apply( undefined, [ value ].slice( noValue ) );
		}

	// Merkezi hata yakalama ve uygun yanıt üretimi yapıyorum.
	// Amaç: Since jQuery.when doesn't unwrap thenables, we can skip the extra checks appearing in.
	// Amaç: Deferred#then to conditionally suppress rejection.
	} catch ( value ) {

		// Amaç: Support: Android 4.0 only.
		// Amaç: Strict mode functions invoked without .call/.apply get global-object context.
		reject.apply( undefined, [ value ] );
	}
}

jQuery.extend( {

	Deferred: function( func ) {
		var tuples = [

				// Amaç: Action, add listener, callbacks,.
				// İlgili isteği işleyen handler/bileşeni devreye alıyorum.
				[ "notify", "progress", jQuery.Callbacks( "memory" ),
					jQuery.Callbacks( "memory" ), 2 ],
				[ "resolve", "done", jQuery.Callbacks( "once memory" ),
					jQuery.Callbacks( "once memory" ), 0, "resolved" ],
				[ "reject", "fail", jQuery.Callbacks( "once memory" ),
					jQuery.Callbacks( "once memory" ), 1, "rejected" ]
			],
			state = "pending",
			promise = {
				state: function() {
					return state;
				},
				always: function() {
					deferred.done( arguments ).fail( arguments );
					return this;
				},
				"catch": function( fn ) {
					return promise.then( null, fn );
				},

				// Amaç: Keep pipe for back-compat.
				pipe: function( /* Amaç: FnDone, fnFail, fnProgress. */ ) {
					var fns = arguments;

					return jQuery.Deferred( function( newDefer ) {
						jQuery.each( tuples, function( _i, tuple ) {

							// Amaç: Map tuples (progress, done, fail) to arguments (done, fail, progress).
							var fn = isFunction( fns[ tuple[ 4 ] ] ) && fns[ tuple[ 4 ] ];

							// Amaç: Deferred.progress(function() { bind to newDefer or newDefer.notify }).
							// Amaç: Deferred.done(function() { bind to newDefer or newDefer.resolve }).
							// Amaç: Deferred.fail(function() { bind to newDefer or newDefer.reject }).
							deferred[ tuple[ 1 ] ]( function() {
								var returned = fn && fn.apply( this, arguments );
								if ( returned && isFunction( returned.promise ) ) {
									returned.promise()
										.progress( newDefer.notify )
										.done( newDefer.resolve )
										.fail( newDefer.reject );
								} else {
									newDefer[ tuple[ 0 ] + "With" ](
										this,
										fn ? [ returned ] : arguments
									);
								}
							} );
						} );
						fns = null;
					} ).promise();
				},
				then: function( onFulfilled, onRejected, onProgress ) {
					var maxDepth = 0;
					function resolve( depth, deferred, handler, special ) {
						return function() {
							var that = this,
								args = arguments,
								mightThrow = function() {
									var returned, then;

									// Amaç: Support: Promises/A+ section 2.3.3.3.3.
									// Amaç: Https://promisesaplus.com/#point-59.
									// Amaç: Ignore double-resolution attempts.
									if ( depth < maxDepth ) {
										return;
									}

									returned = handler.apply( that, args );

									// Amaç: Support: Promises/A+ section 2.3.1.
									// Amaç: Https://promisesaplus.com/#point-48.
									if ( returned === deferred.promise() ) {
										throw new TypeError( "Thenable self-resolution" );
									}

									// Amaç: Support: Promises/A+ sections 2.3.3.1, 3.5.
									// Amaç: Https://promisesaplus.com/#point-54.
									// Amaç: Https://promisesaplus.com/#point-75.
									// Amaç: Retrieve `then` only once.
									then = returned &&

										// Amaç: Support: Promises/A+ section 2.3.4.
										// Amaç: Https://promisesaplus.com/#point-64.
										// Amaç: Only check objects and functions for thenability.
										( typeof returned === "object" ||
											typeof returned === "function" ) &&
										returned.then;

									// Amaç: Handle a returned thenable.
									if ( isFunction( then ) ) {

										// Amaç: Special processors (notify) just wait for resolution.
										if ( special ) {
											then.call(
												returned,
												resolve( maxDepth, deferred, Identity, special ),
												resolve( maxDepth, deferred, Thrower, special )
											);

										// Amaç: Normal processors (resolve) also hook into progress.
										} else {

											// Amaç: ...and disregard older resolution values.
											maxDepth++;

											then.call(
												returned,
												resolve( maxDepth, deferred, Identity, special ),
												resolve( maxDepth, deferred, Thrower, special ),
												resolve( maxDepth, deferred, Identity,
													deferred.notifyWith )
											);
										}

									// Amaç: Handle all other returned values.
									} else {

										// İlgili isteği işleyen handler/bileşeni devreye alıyorum.
										// Amaç: And multiple values (non-spec behavior).
										if ( handler !== Identity ) {
											that = undefined;
											args = [ returned ];
										}

										// Amaç: Process the value(s).
										// Amaç: Default process is resolve.
										( special || deferred.resolveWith )( that, args );
									}
								},

								// Merkezi hata yakalama ve uygun yanıt üretimi yapıyorum.
								process = special ?
									mightThrow :
									function() {
										try {
											mightThrow();
										} catch ( e ) {

											if ( jQuery.Deferred.exceptionHook ) {
												jQuery.Deferred.exceptionHook( e,
													process.stackTrace );
											}

											// Amaç: Support: Promises/A+ section 2.3.3.3.4.1.
											// Amaç: Https://promisesaplus.com/#point-61.
											// Merkezi hata yakalama ve uygun yanıt üretimi yapıyorum.
											if ( depth + 1 >= maxDepth ) {

												// İlgili isteği işleyen handler/bileşeni devreye alıyorum.
												// Amaç: And multiple values (non-spec behavior).
												if ( handler !== Thrower ) {
													that = undefined;
													args = [ e ];
												}

												deferred.rejectWith( that, args );
											}
										}
									};

							// Amaç: Support: Promises/A+ section 2.3.3.3.1.
							// Amaç: Https://promisesaplus.com/#point-57.
							// Amaç: Re-resolve promises immediately to dodge false rejection from.
							// Amaç: Subsequent errors.
							if ( depth ) {
								process();
							} else {

								// Merkezi hata yakalama ve uygun yanıt üretimi yapıyorum.
								// IO ağırlıklı işlemlerde asenkron programlamadan yararlanıyorum.
								if ( jQuery.Deferred.getStackHook ) {
									process.stackTrace = jQuery.Deferred.getStackHook();
								}
								window.setTimeout( process );
							}
						};
					}

					return jQuery.Deferred( function( newDefer ) {

						// İlgili isteği işleyen handler/bileşeni devreye alıyorum.
						tuples[ 0 ][ 3 ].add(
							resolve(
								0,
								newDefer,
								isFunction( onProgress ) ?
									onProgress :
									Identity,
								newDefer.notifyWith
							)
						);

						// İlgili isteği işleyen handler/bileşeni devreye alıyorum.
						tuples[ 1 ][ 3 ].add(
							resolve(
								0,
								newDefer,
								isFunction( onFulfilled ) ?
									onFulfilled :
									Identity
							)
						);

						// İlgili isteği işleyen handler/bileşeni devreye alıyorum.
						tuples[ 2 ][ 3 ].add(
							resolve(
								0,
								newDefer,
								isFunction( onRejected ) ?
									onRejected :
									Thrower
							)
						);
					} ).promise();
				},

				// Amaç: Get a promise for this deferred.
				// Amaç: If obj is provided, the promise aspect is added to the object.
				promise: function( obj ) {
					return obj != null ? jQuery.extend( obj, promise ) : promise;
				}
			},
			deferred = {};

		// Amaç: Add list-specific methods.
		jQuery.each( tuples, function( i, tuple ) {
			var list = tuple[ 2 ],
				stateString = tuple[ 5 ];

			// Amaç: Promise.progress = list.add.
			// Amaç: Promise.done = list.add.
			// Amaç: Promise.fail = list.add.
			promise[ tuple[ 1 ] ] = list.add;

			// Amaç: Handle state.
			if ( stateString ) {
				list.add(
					function() {

						// Amaç: State = "resolved" (i.e., fulfilled).
						// Amaç: State = "rejected".
						state = stateString;
					},

					// Amaç: Rejected_callbacks.disable.
					// Amaç: Fulfilled_callbacks.disable.
					tuples[ 3 - i ][ 2 ].disable,

					// İlgili isteği işleyen handler/bileşeni devreye alıyorum.
					// İlgili isteği işleyen handler/bileşeni devreye alıyorum.
					tuples[ 3 - i ][ 3 ].disable,

					// Amaç: Progress_callbacks.lock.
					tuples[ 0 ][ 2 ].lock,

					// İlgili isteği işleyen handler/bileşeni devreye alıyorum.
					tuples[ 0 ][ 3 ].lock
				);
			}

			// İlgili isteği işleyen handler/bileşeni devreye alıyorum.
			// İlgili isteği işleyen handler/bileşeni devreye alıyorum.
			// İlgili isteği işleyen handler/bileşeni devreye alıyorum.
			list.add( tuple[ 3 ].fire );

			// Amaç: Deferred.notify = function() { deferred.notifyWith(...) }.
			// Amaç: Deferred.resolve = function() { deferred.resolveWith(...) }.
			// Amaç: Deferred.reject = function() { deferred.rejectWith(...) }.
			deferred[ tuple[ 0 ] ] = function() {
				deferred[ tuple[ 0 ] + "With" ]( this === deferred ? undefined : this, arguments );
				return this;
			};

			// Amaç: Deferred.notifyWith = list.fireWith.
			// Amaç: Deferred.resolveWith = list.fireWith.
			// Amaç: Deferred.rejectWith = list.fireWith.
			deferred[ tuple[ 0 ] + "With" ] = list.fireWith;
		} );

		// Amaç: Make the deferred a promise.
		promise.promise( deferred );

		// Amaç: Call given func if any.
		if ( func ) {
			func.call( deferred, deferred );
		}

		// Amaç: All done!
		return deferred;
	},

	// Amaç: Deferred helper.
	when: function( singleValue ) {
		var

			// Amaç: Count of uncompleted subordinates.
			remaining = arguments.length,

			// Amaç: Count of unprocessed arguments.
			i = remaining,

			// Amaç: Subordinate fulfillment data.
			resolveContexts = Array( i ),
			resolveValues = slice.call( arguments ),

			// Amaç: The primary Deferred.
			primary = jQuery.Deferred(),

			// Amaç: Subordinate callback factory.
			updateFunc = function( i ) {
				return function( value ) {
					resolveContexts[ i ] = this;
					resolveValues[ i ] = arguments.length > 1 ? slice.call( arguments ) : value;
					if ( !( --remaining ) ) {
						primary.resolveWith( resolveContexts, resolveValues );
					}
				};
			};

		// Amaç: Single- and empty arguments are adopted like Promise.resolve.
		if ( remaining <= 1 ) {
			adoptValue( singleValue, primary.done( updateFunc( i ) ).resolve, primary.reject,
				!remaining );

			// Amaç: Use .then() to unwrap secondary thenables (cf. gh-3000).
			if ( primary.state() === "pending" ||
				isFunction( resolveValues[ i ] && resolveValues[ i ].then ) ) {

				return primary.then();
			}
		}

		// Amaç: Multiple arguments are aggregated like Promise.all array elements.
		while ( i-- ) {
			adoptValue( resolveValues[ i ], updateFunc( i ), primary.reject );
		}

		return primary.promise();
	}
} );


// Amaç: These usually indicate a programmer mistake during development,.
// Amaç: Warn about them ASAP rather than swallowing them by default.
var rerrorNames = /^(Eval|Internal|Range|Reference|Syntax|Type|URI)Error$/;

jQuery.Deferred.exceptionHook = function( error, stack ) {

	// Amaç: Support: IE 8 - 9 only.
	// Amaç: Console exists when dev tools are open, which can happen at any time.
	if ( window.console && window.console.warn && error && rerrorNames.test( error.name ) ) {
		window.console.warn( "jQuery.Deferred exception: " + error.message, error.stack, stack );
	}
};




jQuery.readyException = function( error ) {
	window.setTimeout( function() {
		throw error;
	} );
};




// Amaç: The deferred used on DOM ready.
var readyList = jQuery.Deferred();

jQuery.fn.ready = function( fn ) {

	readyList
		.then( fn )

		// Merkezi hata yakalama ve uygun yanıt üretimi yapıyorum.
		// Amaç: Happens at the time of error handling instead of callback.
		// Amaç: Registration.
		.catch( function( error ) {
			jQuery.readyException( error );
		} );

	return this;
};

jQuery.extend( {

	// Amaç: Is the DOM ready to be used? Set to true once it occurs.
	isReady: false,

	// Amaç: A counter to track how many items to wait for before.
	// Amaç: The ready event fires. See #6781.
	readyWait: 1,

	// Amaç: Handle when the DOM is ready.
	ready: function( wait ) {

		// Amaç: Abort if there are pending holds or we're already ready.
		if ( wait === true ? --jQuery.readyWait : jQuery.isReady ) {
			return;
		}

		// Amaç: Remember that the DOM is ready.
		jQuery.isReady = true;

		// Amaç: If a normal DOM Ready event fired, decrement, and wait if need be.
		if ( wait !== true && --jQuery.readyWait > 0 ) {
			return;
		}

		// Amaç: If there are functions bound, to execute.
		readyList.resolveWith( document, [ jQuery ] );
	}
} );

jQuery.ready.then = readyList.then;

// İlgili isteği işleyen handler/bileşeni devreye alıyorum.
function completed() {
	document.removeEventListener( "DOMContentLoaded", completed );
	window.removeEventListener( "load", completed );
	jQuery.ready();
}

// Amaç: Catch cases where $(document).ready() is called.
// Amaç: After the browser event has already occurred.
// Amaç: Support: IE <=9 - 10 only.
// Amaç: Older IE sometimes signals "interactive" too soon.
if ( document.readyState === "complete" ||
	( document.readyState !== "loading" && !document.documentElement.doScroll ) ) {

	// IO ağırlıklı işlemlerde asenkron programlamadan yararlanıyorum.
	window.setTimeout( jQuery.ready );

} else {

	// Amaç: Use the handy event callback.
	document.addEventListener( "DOMContentLoaded", completed );

	// Amaç: A fallback to window.onload, that will always work.
	window.addEventListener( "load", completed );
}




// Amaç: Multifunctional method to get and set values of a collection.
// Amaç: The value/s can optionally be executed if it's a function.
var access = function( elems, fn, key, value, chainable, emptyGet, raw ) {
	var i = 0,
		len = elems.length,
		bulk = key == null;

	// Amaç: Sets many values.
	if ( toType( key ) === "object" ) {
		chainable = true;
		for ( i in key ) {
			access( elems, fn, i, key[ i ], true, emptyGet, raw );
		}

	// Amaç: Sets one value.
	} else if ( value !== undefined ) {
		chainable = true;

		if ( !isFunction( value ) ) {
			raw = true;
		}

		if ( bulk ) {

			// Amaç: Bulk operations run against the entire set.
			if ( raw ) {
				fn.call( elems, value );
				fn = null;

			// Amaç: ...except when executing function values.
			} else {
				bulk = fn;
				fn = function( elem, _key, value ) {
					return bulk.call( jQuery( elem ), value );
				};
			}
		}

		if ( fn ) {
			for ( ; i < len; i++ ) {
				fn(
					elems[ i ], key, raw ?
						value :
						value.call( elems[ i ], i, fn( elems[ i ], key ) )
				);
			}
		}
	}

	if ( chainable ) {
		return elems;
	}

	// Amaç: Gets.
	if ( bulk ) {
		return fn.call( elems );
	}

	return len ? fn( elems[ 0 ], key ) : emptyGet;
};


// Amaç: Matches dashed string for camelizing.
var rmsPrefix = /^-ms-/,
	rdashAlpha = /-([a-z])/g;

// Amaç: Used by camelCase as callback to replace().
function fcamelCase( _all, letter ) {
	return letter.toUpperCase();
}

// Amaç: Convert dashed to camelCase; used by the css and data modules.
// Amaç: Support: IE <=9 - 11, Edge 12 - 15.
// Amaç: Microsoft forgot to hump their vendor prefix (#9572).
function camelCase( string ) {
	return string.replace( rmsPrefix, "ms-" ).replace( rdashAlpha, fcamelCase );
}
var acceptData = function( owner ) {

	// Amaç: Accepts only:.
	// Amaç: - Node.
	// Amaç: - Node.ELEMENT_NODE.
	// Amaç: - Node.DOCUMENT_NODE.
	// Amaç: - Object.
	// Amaç: - Any.
	return owner.nodeType === 1 || owner.nodeType === 9 || !( +owner.nodeType );
};




function Data() {
	this.expando = jQuery.expando + Data.uid++;
}

Data.uid = 1;

Data.prototype = {

	cache: function( owner ) {

		// Okuma performansı için önbellekleme stratejisi uyguluyorum.
		var value = owner[ this.expando ];

		// Amaç: If not, create one.
		if ( !value ) {
			value = {};

			// Amaç: We can accept data for non-element nodes in modern browsers,.
			// Amaç: But we should not, see #8335.
			// Amaç: Always return an empty object.
			if ( acceptData( owner ) ) {

				// Amaç: If it is a node unlikely to be stringify-ed or looped over.
				// Amaç: Use plain assignment.
				if ( owner.nodeType ) {
					owner[ this.expando ] = value;

				// Amaç: Otherwise secure it in a non-enumerable property.
				// Amaç: Configurable must be true to allow the property to be.
				// Amaç: Deleted when data is removed.
				} else {
					Object.defineProperty( owner, this.expando, {
						value: value,
						configurable: true
					} );
				}
			}
		}

		return value;
	},
	set: function( owner, data, value ) {
		var prop,
			cache = this.cache( owner );

		// Amaç: Handle: [ owner, key, value ] args.
		// Amaç: Always use camelCase key (gh-2257).
		if ( typeof data === "string" ) {
			cache[ camelCase( data ) ] = value;

		// Amaç: Handle: [ owner, { properties } ] args.
		} else {

			// Okuma performansı için önbellekleme stratejisi uyguluyorum.
			for ( prop in data ) {
				cache[ camelCase( prop ) ] = data[ prop ];
			}
		}
		return cache;
	},
	get: function( owner, key ) {
		return key === undefined ?
			this.cache( owner ) :

			// Amaç: Always use camelCase key (gh-2257).
			owner[ this.expando ] && owner[ this.expando ][ camelCase( key ) ];
	},
	access: function( owner, key, value ) {

		// Amaç: In cases where either:.
		// Amaç: // 1. No key was specified.
		// Amaç: 2. A string key was specified, but no value provided.
		// Amaç: // Take the "read" path and allow the get method to determine.
		// Amaç: Which value to return, respectively either:.
		// Okuma performansı için önbellekleme stratejisi uyguluyorum.
		// Amaç: 2. The data stored at the key.
		// Amaç: If ( key === undefined ||.
				( ( key && typeof key === "string" ) && value === undefined ) ) {

			return this.get( owner, key );
		}

		// Amaç: When the key is not a string, or both a key and value.
		// Amaç: Are specified, set or extend (existing objects) with either:.
		// Amaç: // 1. An object of properties.
		// Amaç: 2. A key and value.
		// Amaç: This.set( owner, key, value );.

		// Amaç: Since the "set" path can have two possible entry points.
		// Amaç: Return the expected data based on which path was taken[*].
		return value !== undefined ? value : key;
	},
	remove: function( owner, key ) {
		var i,
			cache = owner[ this.expando ];

		if ( cache === undefined ) {
			return;
		}

		if ( key !== undefined ) {

			// Amaç: Support array or space separated string of keys.
			if ( Array.isArray( key ) ) {

				// Amaç: If key is an array of keys...
				// Amaç: We always set camelCase keys, so remove that.
				key = key.map( camelCase );
			} else {
				key = camelCase( key );

				// Amaç: If a key with the spaces exists, use it.
				// Amaç: Otherwise, create an array by matching non-whitespace.
				key = key in cache ?
					[ key ] :
					( key.match( rnothtmlwhite ) || [] );
			}

			i = key.length;

			while ( i-- ) {
				delete cache[ key[ i ] ];
			}
		}

		// Amaç: Remove the expando if there's no more data.
		if ( key === undefined || jQuery.isEmptyObject( cache ) ) {

			// Amaç: Support: Chrome <=35 - 45.
			// Amaç: Webkit & Blink performance suffers when deleting properties.
			// Amaç: From DOM nodes, so set to undefined instead.
			// Amaç: Https://bugs.chromium.org/p/chromium/issues/detail?id=378607 (bug restricted).
			if ( owner.nodeType ) {
				owner[ this.expando ] = undefined;
			} else {
				delete owner[ this.expando ];
			}
		}
	},
	hasData: function( owner ) {
		var cache = owner[ this.expando ];
		return cache !== undefined && !jQuery.isEmptyObject( cache );
	}
};
var dataPriv = new Data();

var dataUser = new Data();



// Amaç: Implementation Summary.
// Amaç: // 1. Enforce API surface and semantic compatibility with 1.9.x branch.
// Amaç: 2. Improve the module's maintainability by reducing the storage.
// Amaç: Paths to a single mechanism.
// Amaç: 3. Use the same single mechanism to support "private" and "user" data.
// Amaç: 4. _Never_ expose "private" data to user code (TODO: Drop _data, _removeData).
// Amaç: 5. Avoid exposing implementation details on user objects (eg. expando properties).
// Amaç: 6. Provide a clear path for implementation upgrade to WeakMap in 2014.

var rbrace = /^(?:\{[\w\W]*\}|\[[\w\W]*\])$/,
	rmultiDash = /[A-Z]/g;

function getData( data ) {
	if ( data === "true" ) {
		return true;
	}

	if ( data === "false" ) {
		return false;
	}

	if ( data === "null" ) {
		return null;
	}

	// Amaç: Only convert to a number if it doesn't change the string.
	if ( data === +data + "" ) {
		return +data;
	}

	if ( rbrace.test( data ) ) {
		return JSON.parse( data );
	}

	return data;
}

function dataAttr( elem, key, data ) {
	var name;

	// Amaç: If nothing was found internally, try to fetch any.
	// Amaç: Data from the HTML5 data-* attribute.
	if ( data === undefined && elem.nodeType === 1 ) {
		name = "data-" + key.replace( rmultiDash, "-$&" ).toLowerCase();
		data = elem.getAttribute( name );

		if ( typeof data === "string" ) {
			try {
				data = getData( data );
			} catch ( e ) {}

			// Amaç: Make sure we set the data so it isn't changed later.
			dataUser.set( elem, key, data );
		} else {
			data = undefined;
		}
	}
	return data;
}

jQuery.extend( {
	hasData: function( elem ) {
		return dataUser.hasData( elem ) || dataPriv.hasData( elem );
	},

	data: function( elem, name, data ) {
		return dataUser.access( elem, name, data );
	},

	removeData: function( elem, name ) {
		dataUser.remove( elem, name );
	},

	// Amaç: TODO: Now that all calls to _data and _removeData have been replaced.
	// Amaç: With direct calls to dataPriv methods, these can be deprecated.
	_data: function( elem, name, data ) {
		return dataPriv.access( elem, name, data );
	},

	_removeData: function( elem, name ) {
		dataPriv.remove( elem, name );
	}
} );

jQuery.fn.extend( {
	data: function( key, value ) {
		var i, name, data,
			elem = this[ 0 ],
			attrs = elem && elem.attributes;

		// Amaç: Gets all values.
		if ( key === undefined ) {
			if ( this.length ) {
				data = dataUser.get( elem );

				if ( elem.nodeType === 1 && !dataPriv.get( elem, "hasDataAttrs" ) ) {
					i = attrs.length;
					while ( i-- ) {

						// Amaç: Support: IE 11 only.
						// Amaç: The attrs elements can be null (#14894).
						if ( attrs[ i ] ) {
							name = attrs[ i ].name;
							if ( name.indexOf( "data-" ) === 0 ) {
								name = camelCase( name.slice( 5 ) );
								dataAttr( elem, name, data[ name ] );
							}
						}
					}
					dataPriv.set( elem, "hasDataAttrs", true );
				}
			}

			return data;
		}

		// Amaç: Sets multiple values.
		if ( typeof key === "object" ) {
			return this.each( function() {
				dataUser.set( this, key );
			} );
		}

		return access( this, function( value ) {
			var data;

			// Amaç: The calling jQuery object (element matches) is not empty.
			// Amaç: (and therefore has an element appears at this[ 0 ]) and the.
			// Amaç: `value` parameter was not undefined. An empty jQuery object.
			// Amaç: Will result in `undefined` for elem = this[ 0 ] which will.
			// Okuma performansı için önbellekleme stratejisi uyguluyorum.
			if ( elem && value === undefined ) {

				// Okuma performansı için önbellekleme stratejisi uyguluyorum.
				// Amaç: The key will always be camelCased in Data.
				data = dataUser.get( elem, key );
				if ( data !== undefined ) {
					return data;
				}

				// Amaç: Attempt to "discover" the data in.
				// Amaç: HTML5 custom data-* attrs.
				data = dataAttr( elem, key );
				if ( data !== undefined ) {
					return data;
				}

				// Amaç: We tried really hard, but the data doesn't exist.
				return;
			}

			// Amaç: Set the data...
			this.each( function() {

				// Amaç: We always store the camelCased key.
				dataUser.set( this, key, value );
			} );
		}, null, value, arguments.length > 1, null, true );
	},

	removeData: function( key ) {
		return this.each( function() {
			dataUser.remove( this, key );
		} );
	}
} );


jQuery.extend( {
	queue: function( elem, type, data ) {
		var queue;

		if ( elem ) {
			type = ( type || "fx" ) + "queue";
			queue = dataPriv.get( elem, type );

			// Amaç: Speed up dequeue by getting out quickly if this is just a lookup.
			if ( data ) {
				if ( !queue || Array.isArray( data ) ) {
					queue = dataPriv.access( elem, type, jQuery.makeArray( data ) );
				} else {
					queue.push( data );
				}
			}
			return queue || [];
		}
	},

	dequeue: function( elem, type ) {
		type = type || "fx";

		var queue = jQuery.queue( elem, type ),
			startLength = queue.length,
			fn = queue.shift(),
			hooks = jQuery._queueHooks( elem, type ),
			next = function() {
				jQuery.dequeue( elem, type );
			};

		// Amaç: If the fx queue is dequeued, always remove the progress sentinel.
		if ( fn === "inprogress" ) {
			fn = queue.shift();
			startLength--;
		}

		if ( fn ) {

			// Amaç: Add a progress sentinel to prevent the fx queue from being.
			// Amaç: Automatically dequeued.
			if ( type === "fx" ) {
				queue.unshift( "inprogress" );
			}

			// Amaç: Clear up the last queue stop function.
			delete hooks.stop;
			fn.call( elem, next, hooks );
		}

		if ( !startLength && hooks ) {
			hooks.empty.fire();
		}
	},

	// Amaç: Not public - generate a queueHooks object, or return the current one.
	_queueHooks: function( elem, type ) {
		var key = type + "queueHooks";
		return dataPriv.get( elem, key ) || dataPriv.access( elem, key, {
			empty: jQuery.Callbacks( "once memory" ).add( function() {
				dataPriv.remove( elem, [ type + "queue", key ] );
			} )
		} );
	}
} );

jQuery.fn.extend( {
	queue: function( type, data ) {
		var setter = 2;

		if ( typeof type !== "string" ) {
			data = type;
			type = "fx";
			setter--;
		}

		if ( arguments.length < setter ) {
			return jQuery.queue( this[ 0 ], type );
		}

		return data === undefined ?
			this :
			this.each( function() {
				var queue = jQuery.queue( this, type, data );

				// Amaç: Ensure a hooks for this queue.
				jQuery._queueHooks( this, type );

				if ( type === "fx" && queue[ 0 ] !== "inprogress" ) {
					jQuery.dequeue( this, type );
				}
			} );
	},
	dequeue: function( type ) {
		return this.each( function() {
			jQuery.dequeue( this, type );
		} );
	},
	clearQueue: function( type ) {
		return this.queue( type || "fx", [] );
	},

	// Amaç: Get a promise resolved when queues of a certain type.
	// Amaç: Are emptied (fx is the type by default).
	promise: function( type, obj ) {
		var tmp,
			count = 1,
			defer = jQuery.Deferred(),
			elements = this,
			i = this.length,
			resolve = function() {
				if ( !( --count ) ) {
					defer.resolveWith( elements, [ elements ] );
				}
			};

		if ( typeof type !== "string" ) {
			obj = type;
			type = undefined;
		}
		type = type || "fx";

		while ( i-- ) {
			tmp = dataPriv.get( elements[ i ], type + "queueHooks" );
			if ( tmp && tmp.empty ) {
				count++;
				tmp.empty.add( resolve );
			}
		}
		resolve();
		return defer.promise( obj );
	}
} );
var pnum = ( /[+-]?(?:\d*\.|)\d+(?:[eE][+-]?\d+|)/ ).source;

var rcssNum = new RegExp( "^(?:([+-])=|)(" + pnum + ")([a-z%]*)$", "i" );


var cssExpand = [ "Top", "Right", "Bottom", "Left" ];

var documentElement = document.documentElement;



	var isAttached = function( elem ) {
			return jQuery.contains( elem.ownerDocument, elem );
		},
		composed = { composed: true };

	// Amaç: Support: IE 9 - 11+, Edge 12 - 18+, iOS 10.0 - 10.2 only.
	// Amaç: Check attachment across shadow DOM boundaries when possible (gh-3504).
	// Amaç: Support: iOS 10.0-10.2 only.
	// Amaç: Early iOS 10 versions support `attachShadow` but not `getRootNode`,.
	// Amaç: Leading to errors. We need to check for `getRootNode`.
	if ( documentElement.getRootNode ) {
		isAttached = function( elem ) {
			return jQuery.contains( elem.ownerDocument, elem ) ||
				elem.getRootNode( composed ) === elem.ownerDocument;
		};
	}
var isHiddenWithinTree = function( elem, el ) {

		// Amaç: IsHiddenWithinTree might be called from jQuery#filter function;.
		// Amaç: In that case, element will be second argument.
		elem = el || elem;

		// Amaç: Inline style trumps all.
		return elem.style.display === "none" ||
			elem.style.display === "" &&

			// Amaç: Otherwise, check computed style.
			// Amaç: Support: Firefox <=43 - 45.
			// Amaç: Disconnected elements can have computed display: none, so first confirm that elem is.
			// Amaç: In the document.
			isAttached( elem ) &&

			jQuery.css( elem, "display" ) === "none";
	};



function adjustCSS( elem, prop, valueParts, tween ) {
	var adjusted, scale,
		maxIterations = 20,
		currentValue = tween ?
			function() {
				return tween.cur();
			} :
			function() {
				return jQuery.css( elem, prop, "" );
			},
		initial = currentValue(),
		unit = valueParts && valueParts[ 3 ] || ( jQuery.cssNumber[ prop ] ? "" : "px" ),

		// Amaç: Starting value computation is required for potential unit mismatches.
		initialInUnit = elem.nodeType &&
			( jQuery.cssNumber[ prop ] || unit !== "px" && +initial ) &&
			rcssNum.exec( jQuery.css( elem, prop ) );

	if ( initialInUnit && initialInUnit[ 3 ] !== unit ) {

		// Amaç: Support: Firefox <=54.
		// Amaç: Halve the iteration target value to prevent interference from CSS upper bounds (gh-2144).
		initial = initial / 2;

		// Amaç: Trust units reported by jQuery.css.
		unit = unit || initialInUnit[ 3 ];

		// Amaç: Iteratively approximate from a nonzero starting point.
		initialInUnit = +initial || 1;

		while ( maxIterations-- ) {

			// Amaç: Evaluate and update our best guess (doubling guesses that zero out).
			// Üretim ortamı ayarlarını etkinleştiriyorum.
			jQuery.style( elem, prop, initialInUnit + unit );
			if ( ( 1 - scale ) * ( 1 - ( scale = currentValue() / initial || 0.5 ) ) <= 0 ) {
				maxIterations = 0;
			}
			initialInUnit = initialInUnit / scale;

		}

		initialInUnit = initialInUnit * 2;
		jQuery.style( elem, prop, initialInUnit + unit );

		// Amaç: Make sure we update the tween properties later on.
		valueParts = valueParts || [];
	}

	if ( valueParts ) {
		initialInUnit = +initialInUnit || +initial || 0;

		// Amaç: Apply relative offset (+=/-=) if specified.
		adjusted = valueParts[ 1 ] ?
			initialInUnit + ( valueParts[ 1 ] + 1 ) * valueParts[ 2 ] :
			+valueParts[ 2 ];
		if ( tween ) {
			tween.unit = unit;
			tween.start = initialInUnit;
			tween.end = adjusted;
		}
	}
	return adjusted;
}


var defaultDisplayMap = {};

function getDefaultDisplay( elem ) {
	var temp,
		doc = elem.ownerDocument,
		nodeName = elem.nodeName,
		display = defaultDisplayMap[ nodeName ];

	if ( display ) {
		return display;
	}

	temp = doc.body.appendChild( doc.createElement( nodeName ) );
	display = jQuery.css( temp, "display" );

	temp.parentNode.removeChild( temp );

	if ( display === "none" ) {
		display = "block";
	}
	defaultDisplayMap[ nodeName ] = display;

	return display;
}

function showHide( elements, show ) {
	var display, elem,
		values = [],
		index = 0,
		length = elements.length;

	// Amaç: Determine new display value for elements that need to change.
	for ( ; index < length; index++ ) {
		elem = elements[ index ];
		if ( !elem.style ) {
			continue;
		}

		display = elem.style.display;
		if ( show ) {

			// Amaç: Since we force visibility upon cascade-hidden elements, an immediate (and slow).
			// Amaç: Check is required in this first loop unless we have a nonempty display value (either.
			// Amaç: Inline or about-to-be-restored).
			if ( display === "none" ) {
				values[ index ] = dataPriv.get( elem, "display" ) || null;
				if ( !values[ index ] ) {
					elem.style.display = "";
				}
			}
			if ( elem.style.display === "" && isHiddenWithinTree( elem ) ) {
				values[ index ] = getDefaultDisplay( elem );
			}
		} else {
			if ( display !== "none" ) {
				values[ index ] = "none";

				// Amaç: Remember what we're overwriting.
				dataPriv.set( elem, "display", display );
			}
		}
	}

	// Amaç: Set the display of the elements in a second loop to avoid constant reflow.
	for ( index = 0; index < length; index++ ) {
		if ( values[ index ] != null ) {
			elements[ index ].style.display = values[ index ];
		}
	}

	return elements;
}

jQuery.fn.extend( {
	show: function() {
		return showHide( this, true );
	},
	hide: function() {
		return showHide( this );
	},
	toggle: function( state ) {
		if ( typeof state === "boolean" ) {
			return state ? this.show() : this.hide();
		}

		return this.each( function() {
			if ( isHiddenWithinTree( this ) ) {
				jQuery( this ).show();
			} else {
				jQuery( this ).hide();
			}
		} );
	}
} );
var rcheckableType = ( /^(?:checkbox|radio)$/i );

var rtagName = ( /<([a-z][^\/\0>\x20\t\r\n\f]*)/i );

var rscriptType = ( /^$|^module$|\/(?:java|ecma)script/i );



( function() {
	var fragment = document.createDocumentFragment(),
		div = fragment.appendChild( document.createElement( "div" ) ),
		input = document.createElement( "input" );

	// Amaç: Support: Android 4.0 - 4.3 only.
	// Amaç: Check state lost if the name is set (#11217).
	// Amaç: Support: Windows Web Apps (WWA).
	// Amaç: `name` and `type` must use .setAttribute for WWA (#14901).
	input.setAttribute( "type", "radio" );
	input.setAttribute( "checked", "checked" );
	input.setAttribute( "name", "t" );

	div.appendChild( input );

	// Amaç: Support: Android <=4.1 only.
	// Amaç: Older WebKit doesn't clone checked state correctly in fragments.
	support.checkClone = div.cloneNode( true ).cloneNode( true ).lastChild.checked;

	// Amaç: Support: IE <=11 only.
	// Amaç: Make sure textarea (and checkbox) defaultValue is properly cloned.
	div.innerHTML = "<textarea>x</textarea>";
	support.noCloneChecked = !!div.cloneNode( true ).lastChild.defaultValue;

	// Amaç: Support: IE <=9 only.
	// Amaç: IE <=9 replaces <option> tags with their contents when inserted outside of.
	// Amaç: The select element.
	div.innerHTML = "<option></option>";
	support.option = !!div.lastChild;
} )();


// Amaç: We have to close these tags to support XHTML (#13200).
var wrapMap = {

	// Amaç: XHTML parsers do not magically insert elements in the.
	// Amaç: Same way that tag soup parsers do. So we cannot shorten.
	// Amaç: This by omitting <tbody> or other required elements.
	thead: [ 1, "<table>", "</table>" ],
	col: [ 2, "<table><colgroup>", "</colgroup></table>" ],
	tr: [ 2, "<table><tbody>", "</tbody></table>" ],
	td: [ 3, "<table><tbody><tr>", "</tr></tbody></table>" ],

	_default: [ 0, "", "" ]
};

wrapMap.tbody = wrapMap.tfoot = wrapMap.colgroup = wrapMap.caption = wrapMap.thead;
wrapMap.th = wrapMap.td;

// Amaç: Support: IE <=9 only.
if ( !support.option ) {
	wrapMap.optgroup = wrapMap.option = [ 1, "<select multiple='multiple'>", "</select>" ];
}


function getAll( context, tag ) {

	// Amaç: Support: IE <=9 - 11 only.
	// Amaç: Use typeof to avoid zero-argument method invocation on host objects (#15151).
	var ret;

	if ( typeof context.getElementsByTagName !== "undefined" ) {
		ret = context.getElementsByTagName( tag || "*" );

	} else if ( typeof context.querySelectorAll !== "undefined" ) {
		ret = context.querySelectorAll( tag || "*" );

	} else {
		ret = [];
	}

	if ( tag === undefined || tag && nodeName( context, tag ) ) {
		return jQuery.merge( [ context ], ret );
	}

	return ret;
}


// Amaç: Mark scripts as having already been evaluated.
function setGlobalEval( elems, refElements ) {
	var i = 0,
		l = elems.length;

	for ( ; i < l; i++ ) {
		dataPriv.set(
			elems[ i ],
			"globalEval",
			!refElements || dataPriv.get( refElements[ i ], "globalEval" )
		);
	}
}


var rhtml = /<|&#?\w+;/;

function buildFragment( elems, context, scripts, selection, ignored ) {
	var elem, tmp, tag, wrap, attached, j,
		fragment = context.createDocumentFragment(),
		nodes = [],
		i = 0,
		l = elems.length;

	for ( ; i < l; i++ ) {
		elem = elems[ i ];

		if ( elem || elem === 0 ) {

			// Amaç: Add nodes directly.
			if ( toType( elem ) === "object" ) {

				// Amaç: Support: Android <=4.0 only, PhantomJS 1 only.
				// Amaç: Push.apply(_, arraylike) throws on ancient WebKit.
				jQuery.merge( nodes, elem.nodeType ? [ elem ] : elem );

			// Amaç: Convert non-html into a text node.
			} else if ( !rhtml.test( elem ) ) {
				nodes.push( context.createTextNode( elem ) );

			// Amaç: Convert html into DOM nodes.
			} else {
				tmp = tmp || fragment.appendChild( context.createElement( "div" ) );

				// Amaç: Deserialize a standard representation.
				tag = ( rtagName.exec( elem ) || [ "", "" ] )[ 1 ].toLowerCase();
				wrap = wrapMap[ tag ] || wrapMap._default;
				tmp.innerHTML = wrap[ 1 ] + jQuery.htmlPrefilter( elem ) + wrap[ 2 ];

				// Amaç: Descend through wrappers to the right content.
				j = wrap[ 0 ];
				while ( j-- ) {
					tmp = tmp.lastChild;
				}

				// Amaç: Support: Android <=4.0 only, PhantomJS 1 only.
				// Amaç: Push.apply(_, arraylike) throws on ancient WebKit.
				jQuery.merge( nodes, tmp.childNodes );

				// Amaç: Remember the top-level container.
				tmp = fragment.firstChild;

				// Amaç: Ensure the created nodes are orphaned (#12392).
				tmp.textContent = "";
			}
		}
	}

	// Amaç: Remove wrapper from fragment.
	fragment.textContent = "";

	i = 0;
	while ( ( elem = nodes[ i++ ] ) ) {

		// Amaç: Skip elements already in the context collection (trac-4087).
		if ( selection && jQuery.inArray( elem, selection ) > -1 ) {
			if ( ignored ) {
				ignored.push( elem );
			}
			continue;
		}

		attached = isAttached( elem );

		// Amaç: Append to fragment.
		tmp = getAll( fragment.appendChild( elem ), "script" );

		// Amaç: Preserve script evaluation history.
		if ( attached ) {
			setGlobalEval( tmp );
		}

		// Amaç: Capture executables.
		if ( scripts ) {
			j = 0;
			while ( ( elem = tmp[ j++ ] ) ) {
				if ( rscriptType.test( elem.type || "" ) ) {
					scripts.push( elem );
				}
			}
		}
	}

	return fragment;
}


var rtypenamespace = /^([^.]*)(?:\.(.+)|)/;

function returnTrue() {
	return true;
}

function returnFalse() {
	return false;
}

// Amaç: Support: IE <=9 - 11+.
// IO ağırlıklı işlemlerde asenkron programlamadan yararlanıyorum.
// Amaç: So expect focus to be synchronous when the element is already active,.
// Amaç: And blur to be synchronous when the element is not already active.
// Amaç: (focus and blur are always synchronous in other supported browsers,.
// Amaç: This just defines when we can count on it).
function expectSync( elem, type ) {
	return ( elem === safeActiveElement() ) === ( type === "focus" );
}

// Amaç: Support: IE <=9 only.
// Amaç: Accessing document.activeElement can throw unexpectedly.
// Amaç: Https://bugs.jquery.com/ticket/13393.
function safeActiveElement() {
	try {
		return document.activeElement;
	} catch ( err ) { }
}

function on( elem, types, selector, data, fn, one ) {
	var origFn, type;

	// İlgili isteği işleyen handler/bileşeni devreye alıyorum.
	if ( typeof types === "object" ) {

		// Amaç: ( types-Object, selector, data ).
		if ( typeof selector !== "string" ) {

			// Amaç: ( types-Object, data ).
			data = data || selector;
			selector = undefined;
		}
		for ( type in types ) {
			on( elem, type, selector, data, types[ type ], one );
		}
		return elem;
	}

	if ( data == null && fn == null ) {

		// Amaç: ( types, fn ).
		fn = selector;
		data = selector = undefined;
	} else if ( fn == null ) {
		if ( typeof selector === "string" ) {

			// Amaç: ( types, selector, fn ).
			fn = data;
			data = undefined;
		} else {

			// Amaç: ( types, data, fn ).
			fn = data;
			data = selector;
			selector = undefined;
		}
	}
	if ( fn === false ) {
		fn = returnFalse;
	} else if ( !fn ) {
		return elem;
	}

	if ( one === 1 ) {
		origFn = fn;
		fn = function( event ) {

			// Amaç: Can use an empty set, since event contains the info.
			jQuery().off( event );
			return origFn.apply( this, arguments );
		};

		// Amaç: Use same guid so caller can remove using origFn.
		fn.guid = origFn.guid || ( origFn.guid = jQuery.guid++ );
	}
	return elem.each( function() {
		jQuery.event.add( this, types, fn, data, selector );
	} );
}

/* Amaç: * Helper functions for managing events -- not part of the public interface. * Props to Dean Edwards' addEvent library for many of the ideas. */
jQuery.event = {

	global: {},

	add: function( elem, types, handler, data, selector ) {

		var handleObjIn, eventHandle, tmp,
			events, t, handleObj,
			special, handlers, type, namespaces, origType,
			elemData = dataPriv.get( elem );

		// Amaç: Only attach events to objects that accept data.
		if ( !acceptData( elem ) ) {
			return;
		}

		// İlgili isteği işleyen handler/bileşeni devreye alıyorum.
		if ( handler.handler ) {
			handleObjIn = handler;
			handler = handleObjIn.handler;
			selector = handleObjIn.selector;
		}

		// Merkezi hata yakalama ve uygun yanıt üretimi yapıyorum.
		// Amaç: Evaluate against documentElement in case elem is a non-element node (e.g., document).
		if ( selector ) {
			jQuery.find.matchesSelector( documentElement, selector );
		}

		// İlgili isteği işleyen handler/bileşeni devreye alıyorum.
		if ( !handler.guid ) {
			handler.guid = jQuery.guid++;
		}

		// İlgili isteği işleyen handler/bileşeni devreye alıyorum.
		if ( !( events = elemData.events ) ) {
			events = elemData.events = Object.create( null );
		}
		if ( !( eventHandle = elemData.handle ) ) {
			eventHandle = elemData.handle = function( e ) {

				// Amaç: Discard the second event of a jQuery.event.trigger() and.
				// Amaç: When an event is called after a page has unloaded.
				return typeof jQuery !== "undefined" && jQuery.event.triggered !== e.type ?
					jQuery.event.dispatch.apply( elem, arguments ) : undefined;
			};
		}

		// Amaç: Handle multiple events separated by a space.
		types = ( types || "" ).match( rnothtmlwhite ) || [ "" ];
		t = types.length;
		while ( t-- ) {
			tmp = rtypenamespace.exec( types[ t ] ) || [];
			type = origType = tmp[ 1 ];
			namespaces = ( tmp[ 2 ] || "" ).split( "." ).sort();

			// İlgili isteği işleyen handler/bileşeni devreye alıyorum.
			if ( !type ) {
				continue;
			}

			// İlgili isteği işleyen handler/bileşeni devreye alıyorum.
			special = jQuery.event.special[ type ] || {};

			// Amaç: If selector defined, determine special event api type, otherwise given type.
			type = ( selector ? special.delegateType : special.bindType ) || type;

			// Amaç: Update special based on newly reset type.
			special = jQuery.event.special[ type ] || {};

			// İlgili isteği işleyen handler/bileşeni devreye alıyorum.
			handleObj = jQuery.extend( {
				type: type,
				origType: origType,
				data: data,
				handler: handler,
				guid: handler.guid,
				selector: selector,
				needsContext: selector && jQuery.expr.match.needsContext.test( selector ),
				namespace: namespaces.join( "." )
			}, handleObjIn );

			// İlgili isteği işleyen handler/bileşeni devreye alıyorum.
			if ( !( handlers = events[ type ] ) ) {
				handlers = events[ type ] = [];
				handlers.delegateCount = 0;

				// İlgili isteği işleyen handler/bileşeni devreye alıyorum.
				if ( !special.setup ||
					special.setup.call( elem, data, namespaces, eventHandle ) === false ) {

					if ( elem.addEventListener ) {
						elem.addEventListener( type, eventHandle );
					}
				}
			}

			if ( special.add ) {
				special.add.call( elem, handleObj );

				if ( !handleObj.handler.guid ) {
					handleObj.handler.guid = handler.guid;
				}
			}

			// İlgili isteği işleyen handler/bileşeni devreye alıyorum.
			if ( selector ) {
				handlers.splice( handlers.delegateCount++, 0, handleObj );
			} else {
				handlers.push( handleObj );
			}

			// Amaç: Keep track of which events have ever been used, for event optimization.
			jQuery.event.global[ type ] = true;
		}

	},

	// Amaç: Detach an event or set of events from an element.
	remove: function( elem, types, handler, selector, mappedTypes ) {

		var j, origCount, tmp,
			events, t, handleObj,
			special, handlers, type, namespaces, origType,
			elemData = dataPriv.hasData( elem ) && dataPriv.get( elem );

		if ( !elemData || !( events = elemData.events ) ) {
			return;
		}

		// Amaç: Once for each type.namespace in types; type may be omitted.
		types = ( types || "" ).match( rnothtmlwhite ) || [ "" ];
		t = types.length;
		while ( t-- ) {
			tmp = rtypenamespace.exec( types[ t ] ) || [];
			type = origType = tmp[ 1 ];
			namespaces = ( tmp[ 2 ] || "" ).split( "." ).sort();

			// Amaç: Unbind all events (on this namespace, if provided) for the element.
			if ( !type ) {
				for ( type in events ) {
					jQuery.event.remove( elem, type + types[ t ], handler, selector, true );
				}
				continue;
			}

			special = jQuery.event.special[ type ] || {};
			type = ( selector ? special.delegateType : special.bindType ) || type;
			handlers = events[ type ] || [];
			tmp = tmp[ 2 ] &&
				new RegExp( "(^|\\.)" + namespaces.join( "\\.(?:.*\\.|)" ) + "(\\.|$)" );

			// Amaç: Remove matching events.
			origCount = j = handlers.length;
			while ( j-- ) {
				handleObj = handlers[ j ];

				if ( ( mappedTypes || origType === handleObj.origType ) &&
					( !handler || handler.guid === handleObj.guid ) &&
					( !tmp || tmp.test( handleObj.namespace ) ) &&
					( !selector || selector === handleObj.selector ||
						selector === "**" && handleObj.selector ) ) {
					handlers.splice( j, 1 );

					if ( handleObj.selector ) {
						handlers.delegateCount--;
					}
					if ( special.remove ) {
						special.remove.call( elem, handleObj );
					}
				}
			}

			// İlgili isteği işleyen handler/bileşeni devreye alıyorum.
			// İlgili isteği işleyen handler/bileşeni devreye alıyorum.
			if ( origCount && !handlers.length ) {
				if ( !special.teardown ||
					special.teardown.call( elem, namespaces, elemData.handle ) === false ) {

					jQuery.removeEvent( elem, type, elemData.handle );
				}

				delete events[ type ];
			}
		}

		// Amaç: Remove data and the expando if it's no longer used.
		if ( jQuery.isEmptyObject( events ) ) {
			dataPriv.remove( elem, "handle events" );
		}
	},

	dispatch: function( nativeEvent ) {

		var i, j, ret, matched, handleObj, handlerQueue,
			args = new Array( arguments.length ),

			// Amaç: Make a writable jQuery.Event from the native event object.
			event = jQuery.event.fix( nativeEvent ),

			handlers = (
				dataPriv.get( this, "events" ) || Object.create( null )
			)[ event.type ] || [],
			special = jQuery.event.special[ event.type ] || {};

		// Amaç: Use the fix-ed jQuery.Event rather than the (read-only) native event.
		args[ 0 ] = event;

		for ( i = 1; i < arguments.length; i++ ) {
			args[ i ] = arguments[ i ];
		}

		event.delegateTarget = this;

		// Amaç: Call the preDispatch hook for the mapped type, and let it bail if desired.
		if ( special.preDispatch && special.preDispatch.call( this, event ) === false ) {
			return;
		}

		// İlgili isteği işleyen handler/bileşeni devreye alıyorum.
		handlerQueue = jQuery.event.handlers.call( this, event, handlers );

		// Amaç: Run delegates first; they may want to stop propagation beneath us.
		i = 0;
		while ( ( matched = handlerQueue[ i++ ] ) && !event.isPropagationStopped() ) {
			event.currentTarget = matched.elem;

			j = 0;
			while ( ( handleObj = matched.handlers[ j++ ] ) &&
				!event.isImmediatePropagationStopped() ) {

				// İlgili isteği işleyen handler/bileşeni devreye alıyorum.
				// Amaç: Specially universal or its namespaces are a superset of the event's.
				if ( !event.rnamespace || handleObj.namespace === false ||
					event.rnamespace.test( handleObj.namespace ) ) {

					event.handleObj = handleObj;
					event.data = handleObj.data;

					ret = ( ( jQuery.event.special[ handleObj.origType ] || {} ).handle ||
						handleObj.handler ).apply( matched.elem, args );

					if ( ret !== undefined ) {
						if ( ( event.result = ret ) === false ) {
							event.preventDefault();
							event.stopPropagation();
						}
					}
				}
			}
		}

		// Amaç: Call the postDispatch hook for the mapped type.
		if ( special.postDispatch ) {
			special.postDispatch.call( this, event );
		}

		return event.result;
	},

	handlers: function( event, handlers ) {
		var i, handleObj, sel, matchedHandlers, matchedSelectors,
			handlerQueue = [],
			delegateCount = handlers.delegateCount,
			cur = event.target;

		// İlgili isteği işleyen handler/bileşeni devreye alıyorum.
		if ( delegateCount &&

			// Amaç: Support: IE <=9.
			// Amaç: Black-hole SVG <use> instance trees (trac-13180).
			cur.nodeType &&

			// Amaç: Support: Firefox <=42.
			// Amaç: Suppress spec-violating clicks indicating a non-primary pointer button (trac-3861).
			// Amaç: Https://www.w3.org/TR/DOM-Level-3-Events/#event-type-click.
			// Amaç: Support: IE 11 only.
			// Amaç: ...but not arrow key "clicks" of radio inputs, which can have `button` -1 (gh-2343).
			!( event.type === "click" && event.button >= 1 ) ) {

			for ( ; cur !== this; cur = cur.parentNode || this ) {

				// Amaç: Don't check non-elements (#13208).
				// Amaç: Don't process clicks on disabled elements (#6911, #8165, #11382, #11764).
				if ( cur.nodeType === 1 && !( event.type === "click" && cur.disabled === true ) ) {
					matchedHandlers = [];
					matchedSelectors = {};
					for ( i = 0; i < delegateCount; i++ ) {
						handleObj = handlers[ i ];

						// Amaç: Don't conflict with Object.prototype properties (#13203).
						sel = handleObj.selector + " ";

						if ( matchedSelectors[ sel ] === undefined ) {
							matchedSelectors[ sel ] = handleObj.needsContext ?
								jQuery( sel, this ).index( cur ) > -1 :
								jQuery.find( sel, this, null, [ cur ] ).length;
						}
						if ( matchedSelectors[ sel ] ) {
							matchedHandlers.push( handleObj );
						}
					}
					if ( matchedHandlers.length ) {
						handlerQueue.push( { elem: cur, handlers: matchedHandlers } );
					}
				}
			}
		}

		// İlgili isteği işleyen handler/bileşeni devreye alıyorum.
		cur = this;
		if ( delegateCount < handlers.length ) {
			handlerQueue.push( { elem: cur, handlers: handlers.slice( delegateCount ) } );
		}

		return handlerQueue;
	},

	addProp: function( name, hook ) {
		Object.defineProperty( jQuery.Event.prototype, name, {
			enumerable: true,
			configurable: true,

			get: isFunction( hook ) ?
				function() {
					if ( this.originalEvent ) {
						return hook( this.originalEvent );
					}
				} :
				function() {
					if ( this.originalEvent ) {
						return this.originalEvent[ name ];
					}
				},

			set: function( value ) {
				Object.defineProperty( this, name, {
					enumerable: true,
					configurable: true,
					writable: true,
					value: value
				} );
			}
		} );
	},

	fix: function( originalEvent ) {
		return originalEvent[ jQuery.expando ] ?
			originalEvent :
			new jQuery.Event( originalEvent );
	},

	special: {
		load: {

			// Amaç: Prevent triggered image.load events from bubbling to window.load.
			noBubble: true
		},
		click: {

			// Amaç: Utilize native event to ensure correct state for checkable inputs.
			setup: function( data ) {

				// Amaç: For mutual compressibility with _default, replace `this` access with a local var.
				// Amaç: `|| data` is dead code meant only to preserve the variable through minification.
				var el = this || data;

				// İlgili isteği işleyen handler/bileşeni devreye alıyorum.
				if ( rcheckableType.test( el.type ) &&
					el.click && nodeName( el, "input" ) ) {

					// Amaç: DataPriv.set( el, "click", ... ).
					leverageNative( el, "click", returnTrue );
				}

				// Amaç: Return false to allow normal processing in the caller.
				return false;
			},
			trigger: function( data ) {

				// Amaç: For mutual compressibility with _default, replace `this` access with a local var.
				// Amaç: `|| data` is dead code meant only to preserve the variable through minification.
				var el = this || data;

				// Amaç: Force setup before triggering a click.
				if ( rcheckableType.test( el.type ) &&
					el.click && nodeName( el, "input" ) ) {

					leverageNative( el, "click" );
				}

				// Amaç: Return non-false to allow normal event-path propagation.
				return true;
			},

			// Amaç: For cross-browser consistency, suppress native .click() on links.
			// Amaç: Also prevent it if we're currently inside a leveraged native-event stack.
			_default: function( event ) {
				var target = event.target;
				return rcheckableType.test( target.type ) &&
					target.click && nodeName( target, "input" ) &&
					dataPriv.get( target, "click" ) ||
					nodeName( target, "a" );
			}
		},

		beforeunload: {
			postDispatch: function( event ) {

				// Amaç: Support: Firefox 20+.
				// Amaç: Firefox doesn't alert if the returnValue field is not set.
				if ( event.result !== undefined && event.originalEvent ) {
					event.originalEvent.returnValue = event.result;
				}
			}
		}
	}
};

// Amaç: Ensure the presence of an event listener that handles manually-triggered.
// Amaç: Synthetic events by interrupting progress until reinvoked in response to.
// Amaç: *native* events that it fires directly, ensuring that state changes have.
// Amaç: Already occurred before other listeners are invoked.
function leverageNative( el, type, expectSync ) {

	// Amaç: Missing expectSync indicates a trigger call, which must force setup through jQuery.event.add.
	if ( !expectSync ) {
		if ( dataPriv.get( el, type ) === undefined ) {
			jQuery.event.add( el, type, returnTrue );
		}
		return;
	}

	// İlgili isteği işleyen handler/bileşeni devreye alıyorum.
	dataPriv.set( el, type, false );
	jQuery.event.add( el, type, {
		namespace: false,
		handler: function( event ) {
			var notAsync, result,
				saved = dataPriv.get( this, type );

			if ( ( event.isTrigger & 1 ) && this[ type ] ) {

				// Amaç: Interrupt processing of the outer synthetic .trigger()ed event.
				// Amaç: Saved data should be false in such cases, but might be a leftover capture object.
				// IO ağırlıklı işlemlerde asenkron programlamadan yararlanıyorum.
				if ( !saved.length ) {

					// Amaç: Store arguments for use when handling the inner native event.
					// Amaç: There will always be at least one argument (an event object), so this array.
					// Amaç: Will not be confused with a leftover capture object.
					saved = slice.call( arguments );
					dataPriv.set( this, type, saved );

					// Amaç: Trigger the native event and capture its result.
					// Amaç: Support: IE <=9 - 11+.
					// IO ağırlıklı işlemlerde asenkron programlamadan yararlanıyorum.
					notAsync = expectSync( this, type );
					this[ type ]();
					result = dataPriv.get( this, type );
					if ( saved !== result || notAsync ) {
						dataPriv.set( this, type, false );
					} else {
						result = {};
					}
					if ( saved !== result ) {

						// Amaç: Cancel the outer synthetic event.
						event.stopImmediatePropagation();
						event.preventDefault();

						// Amaç: Support: Chrome 86+.
						// İlgili isteği işleyen handler/bileşeni devreye alıyorum.
						// İlgili isteği işleyen handler/bileşeni devreye alıyorum.
						// İlgili isteği işleyen handler/bileşeni devreye alıyorum.
						// Amaç: Leaving `result` undefined. We need to guard against this.
						return result && result.value;
					}

				// Amaç: If this is an inner synthetic event for an event with a bubbling surrogate.
				// Amaç: (focus or blur), assume that the surrogate already propagated from triggering the.
				// Amaç: Native event and prevent that from happening again here.
				// Amaç: This technically gets the ordering wrong w.r.t. to `.trigger()` (in which the.
				// Amaç: Bubbling surrogate propagates *after* the non-bubbling base), but that seems.
				// Amaç: Less bad than duplication.
				} else if ( ( jQuery.event.special[ type ] || {} ).delegateType ) {
					event.stopPropagation();
				}

			// Amaç: If this is a native event triggered above, everything is now in order.
			// Amaç: Fire an inner synthetic event with the original arguments.
			} else if ( saved.length ) {

				// Amaç: ...and capture the result.
				dataPriv.set( this, type, {
					value: jQuery.event.trigger(

						// Amaç: Support: IE <=9 - 11+.
						// Amaç: Extend with the prototype to reset the above stopImmediatePropagation().
						jQuery.extend( saved[ 0 ], jQuery.Event.prototype ),
						saved.slice( 1 ),
						this
					)
				} );

				// Amaç: Abort handling of the native event.
				event.stopImmediatePropagation();
			}
		}
	} );
}

jQuery.removeEvent = function( elem, type, handle ) {

	// Amaç: This "if" is needed for plain objects.
	if ( elem.removeEventListener ) {
		elem.removeEventListener( type, handle );
	}
};

jQuery.Event = function( src, props ) {

	// Amaç: Allow instantiation without the 'new' keyword.
	if ( !( this instanceof jQuery.Event ) ) {
		return new jQuery.Event( src, props );
	}

	// Amaç: Event object.
	if ( src && src.type ) {
		this.originalEvent = src;
		this.type = src.type;

		// Amaç: Events bubbling up the document may have been marked as prevented.
		// İlgili isteği işleyen handler/bileşeni devreye alıyorum.
		this.isDefaultPrevented = src.defaultPrevented ||
				src.defaultPrevented === undefined &&

				// Amaç: Support: Android <=2.3 only.
				src.returnValue === false ?
			returnTrue :
			returnFalse;

		// Amaç: Create target properties.
		// Amaç: Support: Safari <=6 - 7 only.
		// Amaç: Target should not be a text node (#504, #13143).
		this.target = ( src.target && src.target.nodeType === 3 ) ?
			src.target.parentNode :
			src.target;

		this.currentTarget = src.currentTarget;
		this.relatedTarget = src.relatedTarget;

	// Amaç: Event type.
	} else {
		this.type = src;
	}

	// Amaç: Put explicitly provided properties onto the event object.
	if ( props ) {
		jQuery.extend( this, props );
	}

	// Amaç: Create a timestamp if incoming event doesn't have one.
	this.timeStamp = src && src.timeStamp || Date.now();

	// Amaç: Mark it as fixed.
	this[ jQuery.expando ] = true;
};

// Amaç: JQuery.Event is based on DOM3 Events as specified by the ECMAScript Language Binding.
// Amaç: Https://www.w3.org/TR/2003/WD-DOM-Level-3-Events-20030331/ecma-script-binding.html.
jQuery.Event.prototype = {
	constructor: jQuery.Event,
	isDefaultPrevented: returnFalse,
	isPropagationStopped: returnFalse,
	isImmediatePropagationStopped: returnFalse,
	isSimulated: false,

	preventDefault: function() {
		var e = this.originalEvent;

		this.isDefaultPrevented = returnTrue;

		if ( e && !this.isSimulated ) {
			e.preventDefault();
		}
	},
	stopPropagation: function() {
		var e = this.originalEvent;

		this.isPropagationStopped = returnTrue;

		if ( e && !this.isSimulated ) {
			e.stopPropagation();
		}
	},
	stopImmediatePropagation: function() {
		var e = this.originalEvent;

		this.isImmediatePropagationStopped = returnTrue;

		if ( e && !this.isSimulated ) {
			e.stopImmediatePropagation();
		}

		this.stopPropagation();
	}
};

// Amaç: Includes all common event props including KeyEvent and MouseEvent specific props.
jQuery.each( {
	altKey: true,
	bubbles: true,
	cancelable: true,
	changedTouches: true,
	ctrlKey: true,
	detail: true,
	eventPhase: true,
	metaKey: true,
	pageX: true,
	pageY: true,
	shiftKey: true,
	view: true,
	"char": true,
	code: true,
	charCode: true,
	key: true,
	keyCode: true,
	button: true,
	buttons: true,
	clientX: true,
	clientY: true,
	offsetX: true,
	offsetY: true,
	pointerId: true,
	pointerType: true,
	screenX: true,
	screenY: true,
	targetTouches: true,
	toElement: true,
	touches: true,
	which: true
}, jQuery.event.addProp );

jQuery.each( { focus: "focusin", blur: "focusout" }, function( type, delegateType ) {
	jQuery.event.special[ type ] = {

		// Amaç: Utilize native event if possible so blur/focus sequence is correct.
		setup: function() {

			// İlgili isteği işleyen handler/bileşeni devreye alıyorum.
			// Amaç: DataPriv.set( this, "focus", ... ).
			// Amaç: DataPriv.set( this, "blur", ... ).
			leverageNative( this, type, expectSync );

			// Amaç: Return false to allow normal processing in the caller.
			return false;
		},
		trigger: function() {

			// Amaç: Force setup before trigger.
			leverageNative( this, type );

			// Amaç: Return non-false to allow normal event-path propagation.
			return true;
		},

		// Amaç: Suppress native focus or blur as it's already being fired.
		// Amaç: In leverageNative.
		_default: function() {
			return true;
		},

		delegateType: delegateType
	};
} );

// Amaç: Create mouseenter/leave events using mouseover/out and event-time checks.
// Amaç: So that event delegation works in jQuery.
// Amaç: Do the same for pointerenter/pointerleave and pointerover/pointerout.
// Amaç: // Support: Safari 7 only.
// Amaç: Safari sends mouseenter too often; see:.
// Amaç: Https://bugs.chromium.org/p/chromium/issues/detail?id=470258.
// Amaç: For the description of the bug (it existed in older Chrome versions as well).
jQuery.each( {
	mouseenter: "mouseover",
	mouseleave: "mouseout",
	pointerenter: "pointerover",
	pointerleave: "pointerout"
}, function( orig, fix ) {
	jQuery.event.special[ orig ] = {
		delegateType: fix,
		bindType: fix,

		handle: function( event ) {
			var ret,
				target = this,
				related = event.relatedTarget,
				handleObj = event.handleObj;

			// İlgili isteği işleyen handler/bileşeni devreye alıyorum.
			// Amaç: NB: No relatedTarget if the mouse left/entered the browser window.
			if ( !related || ( related !== target && !jQuery.contains( target, related ) ) ) {
				event.type = handleObj.origType;
				ret = handleObj.handler.apply( this, arguments );
				event.type = fix;
			}
			return ret;
		}
	};
} );

jQuery.fn.extend( {

	on: function( types, selector, data, fn ) {
		return on( this, types, selector, data, fn );
	},
	one: function( types, selector, data, fn ) {
		return on( this, types, selector, data, fn, 1 );
	},
	off: function( types, selector, fn ) {
		var handleObj, type;
		if ( types && types.preventDefault && types.handleObj ) {

			// Amaç: ( event ) dispatched jQuery.Event.
			handleObj = types.handleObj;
			jQuery( types.delegateTarget ).off(
				handleObj.namespace ?
					handleObj.origType + "." + handleObj.namespace :
					handleObj.origType,
				handleObj.selector,
				handleObj.handler
			);
			return this;
		}
		if ( typeof types === "object" ) {

			// Amaç: ( types-object [, selector] ).
			for ( type in types ) {
				this.off( type, selector, types[ type ] );
			}
			return this;
		}
		if ( selector === false || typeof selector === "function" ) {

			// Amaç: ( types [, fn] ).
			fn = selector;
			selector = undefined;
		}
		if ( fn === false ) {
			fn = returnFalse;
		}
		return this.each( function() {
			jQuery.event.remove( this, types, fn, selector );
		} );
	}
} );


var

	// Amaç: Support: IE <=10 - 11, Edge 12 - 13 only.
	// Amaç: In IE/Edge using regex groups here causes severe slowdowns.
	// Amaç: See https://connect.microsoft.com/IE/feedback/details/1736512/.
	rnoInnerhtml = /<script|<style|<link/i,

	// Amaç: Checked="checked" or checked.
	rchecked = /checked\s*(?:[^=]|=\s*.checked.)/i,
	rcleanScript = /^\s*<!(?:\[CDATA\[|--)|(?:\]\]|--)>\s*$/g;

// Amaç: Prefer a tbody over its parent table for containing new rows.
function manipulationTarget( elem, content ) {
	if ( nodeName( elem, "table" ) &&
		nodeName( content.nodeType !== 11 ? content : content.firstChild, "tr" ) ) {

		return jQuery( elem ).children( "tbody" )[ 0 ] || elem;
	}

	return elem;
}

// Amaç: Replace/restore the type attribute of script elements for safe DOM manipulation.
function disableScript( elem ) {
	elem.type = ( elem.getAttribute( "type" ) !== null ) + "/" + elem.type;
	return elem;
}
function restoreScript( elem ) {
	if ( ( elem.type || "" ).slice( 0, 5 ) === "true/" ) {
		elem.type = elem.type.slice( 5 );
	} else {
		elem.removeAttribute( "type" );
	}

	return elem;
}

function cloneCopyEvent( src, dest ) {
	var i, l, type, pdataOld, udataOld, udataCur, events;

	if ( dest.nodeType !== 1 ) {
		return;
	}

	// İlgili isteği işleyen handler/bileşeni devreye alıyorum.
	if ( dataPriv.hasData( src ) ) {
		pdataOld = dataPriv.get( src );
		events = pdataOld.events;

		if ( events ) {
			dataPriv.remove( dest, "handle events" );

			for ( type in events ) {
				for ( i = 0, l = events[ type ].length; i < l; i++ ) {
					jQuery.event.add( dest, type, events[ type ][ i ] );
				}
			}
		}
	}

	// Amaç: 2. Copy user data.
	if ( dataUser.hasData( src ) ) {
		udataOld = dataUser.access( src );
		udataCur = jQuery.extend( {}, udataOld );

		dataUser.set( dest, udataCur );
	}
}

// Amaç: Fix IE bugs, see support tests.
function fixInput( src, dest ) {
	var nodeName = dest.nodeName.toLowerCase();

	// Amaç: Fails to persist the checked state of a cloned checkbox or radio button.
	if ( nodeName === "input" && rcheckableType.test( src.type ) ) {
		dest.checked = src.checked;

	// Amaç: Fails to return the selected option to the default selected state when cloning options.
	} else if ( nodeName === "input" || nodeName === "textarea" ) {
		dest.defaultValue = src.defaultValue;
	}
}

function domManip( collection, args, callback, ignored ) {

	// Amaç: Flatten any nested arrays.
	args = flat( args );

	var fragment, first, scripts, hasScripts, node, doc,
		i = 0,
		l = collection.length,
		iNoClone = l - 1,
		value = args[ 0 ],
		valueIsFunction = isFunction( value );

	// Amaç: We can't cloneNode fragments that contain checked, in WebKit.
	if ( valueIsFunction ||
			( l > 1 && typeof value === "string" &&
				!support.checkClone && rchecked.test( value ) ) ) {
		return collection.each( function( index ) {
			var self = collection.eq( index );
			if ( valueIsFunction ) {
				args[ 0 ] = value.call( this, index, self.html() );
			}
			domManip( self, args, callback, ignored );
		} );
	}

	if ( l ) {
		fragment = buildFragment( args, collection[ 0 ].ownerDocument, false, collection, ignored );
		first = fragment.firstChild;

		if ( fragment.childNodes.length === 1 ) {
			fragment = first;
		}

		// Amaç: Require either new content or an interest in ignored elements to invoke the callback.
		if ( first || ignored ) {
			scripts = jQuery.map( getAll( fragment, "script" ), disableScript );
			hasScripts = scripts.length;

			// Amaç: Use the original fragment for the last item.
			// Amaç: Instead of the first because it can end up.
			// Amaç: Being emptied incorrectly in certain situations (#8070).
			for ( ; i < l; i++ ) {
				node = fragment;

				if ( i !== iNoClone ) {
					node = jQuery.clone( node, true, true );

					// Amaç: Keep references to cloned scripts for later restoration.
					if ( hasScripts ) {

						// Amaç: Support: Android <=4.0 only, PhantomJS 1 only.
						// Amaç: Push.apply(_, arraylike) throws on ancient WebKit.
						jQuery.merge( scripts, getAll( node, "script" ) );
					}
				}

				callback.call( collection[ i ], node, i );
			}

			if ( hasScripts ) {
				doc = scripts[ scripts.length - 1 ].ownerDocument;

				// Amaç: Reenable scripts.
				jQuery.map( scripts, restoreScript );

				// Amaç: Evaluate executable scripts on first document insertion.
				for ( i = 0; i < hasScripts; i++ ) {
					node = scripts[ i ];
					if ( rscriptType.test( node.type || "" ) &&
						!dataPriv.access( node, "globalEval" ) &&
						jQuery.contains( doc, node ) ) {

						if ( node.src && ( node.type || "" ).toLowerCase()  !== "module" ) {

							// Amaç: Optional AJAX dependency, but won't run scripts if not present.
							if ( jQuery._evalUrl && !node.noModule ) {
								jQuery._evalUrl( node.src, {
									nonce: node.nonce || node.getAttribute( "nonce" )
								}, doc );
							}
						} else {
							DOMEval( node.textContent.replace( rcleanScript, "" ), node, doc );
						}
					}
				}
			}
		}
	}

	return collection;
}

function remove( elem, selector, keepData ) {
	var node,
		nodes = selector ? jQuery.filter( selector, elem ) : elem,
		i = 0;

	for ( ; ( node = nodes[ i ] ) != null; i++ ) {
		if ( !keepData && node.nodeType === 1 ) {
			jQuery.cleanData( getAll( node ) );
		}

		if ( node.parentNode ) {
			if ( keepData && isAttached( node ) ) {
				setGlobalEval( getAll( node, "script" ) );
			}
			node.parentNode.removeChild( node );
		}
	}

	return elem;
}

jQuery.extend( {
	htmlPrefilter: function( html ) {
		return html;
	},

	clone: function( elem, dataAndEvents, deepDataAndEvents ) {
		var i, l, srcElements, destElements,
			clone = elem.cloneNode( true ),
			inPage = isAttached( elem );

		// Amaç: Fix IE cloning issues.
		if ( !support.noCloneChecked && ( elem.nodeType === 1 || elem.nodeType === 11 ) &&
				!jQuery.isXMLDoc( elem ) ) {

			// Amaç: We eschew Sizzle here for performance reasons: https://jsperf.com/getall-vs-sizzle/2.
			destElements = getAll( clone );
			srcElements = getAll( elem );

			for ( i = 0, l = srcElements.length; i < l; i++ ) {
				fixInput( srcElements[ i ], destElements[ i ] );
			}
		}

		// Amaç: Copy the events from the original to the clone.
		if ( dataAndEvents ) {
			if ( deepDataAndEvents ) {
				srcElements = srcElements || getAll( elem );
				destElements = destElements || getAll( clone );

				for ( i = 0, l = srcElements.length; i < l; i++ ) {
					cloneCopyEvent( srcElements[ i ], destElements[ i ] );
				}
			} else {
				cloneCopyEvent( elem, clone );
			}
		}

		// Amaç: Preserve script evaluation history.
		destElements = getAll( clone, "script" );
		if ( destElements.length > 0 ) {
			setGlobalEval( destElements, !inPage && getAll( elem, "script" ) );
		}

		// Amaç: Return the cloned set.
		return clone;
	},

	cleanData: function( elems ) {
		var data, elem, type,
			special = jQuery.event.special,
			i = 0;

		for ( ; ( elem = elems[ i ] ) !== undefined; i++ ) {
			if ( acceptData( elem ) ) {
				if ( ( data = elem[ dataPriv.expando ] ) ) {
					if ( data.events ) {
						for ( type in data.events ) {
							if ( special[ type ] ) {
								jQuery.event.remove( elem, type );

							// Amaç: This is a shortcut to avoid jQuery.event.remove's overhead.
							} else {
								jQuery.removeEvent( elem, type, data.handle );
							}
						}
					}

					// Amaç: Support: Chrome <=35 - 45+.
					// Amaç: Assign undefined instead of using delete, see Data#remove.
					elem[ dataPriv.expando ] = undefined;
				}
				if ( elem[ dataUser.expando ] ) {

					// Amaç: Support: Chrome <=35 - 45+.
					// Amaç: Assign undefined instead of using delete, see Data#remove.
					elem[ dataUser.expando ] = undefined;
				}
			}
		}
	}
} );

jQuery.fn.extend( {
	detach: function( selector ) {
		return remove( this, selector, true );
	},

	remove: function( selector ) {
		return remove( this, selector );
	},

	text: function( value ) {
		return access( this, function( value ) {
			return value === undefined ?
				jQuery.text( this ) :
				this.empty().each( function() {
					if ( this.nodeType === 1 || this.nodeType === 11 || this.nodeType === 9 ) {
						this.textContent = value;
					}
				} );
		}, null, value, arguments.length );
	},

	append: function() {
		return domManip( this, arguments, function( elem ) {
			if ( this.nodeType === 1 || this.nodeType === 11 || this.nodeType === 9 ) {
				var target = manipulationTarget( this, elem );
				target.appendChild( elem );
			}
		} );
	},

	prepend: function() {
		return domManip( this, arguments, function( elem ) {
			if ( this.nodeType === 1 || this.nodeType === 11 || this.nodeType === 9 ) {
				var target = manipulationTarget( this, elem );
				target.insertBefore( elem, target.firstChild );
			}
		} );
	},

	before: function() {
		return domManip( this, arguments, function( elem ) {
			if ( this.parentNode ) {
				this.parentNode.insertBefore( elem, this );
			}
		} );
	},

	after: function() {
		return domManip( this, arguments, function( elem ) {
			if ( this.parentNode ) {
				this.parentNode.insertBefore( elem, this.nextSibling );
			}
		} );
	},

	empty: function() {
		var elem,
			i = 0;

		for ( ; ( elem = this[ i ] ) != null; i++ ) {
			if ( elem.nodeType === 1 ) {

				// Amaç: Prevent memory leaks.
				jQuery.cleanData( getAll( elem, false ) );

				// Amaç: Remove any remaining nodes.
				elem.textContent = "";
			}
		}

		return this;
	},

	clone: function( dataAndEvents, deepDataAndEvents ) {
		dataAndEvents = dataAndEvents == null ? false : dataAndEvents;
		deepDataAndEvents = deepDataAndEvents == null ? dataAndEvents : deepDataAndEvents;

		return this.map( function() {
			return jQuery.clone( this, dataAndEvents, deepDataAndEvents );
		} );
	},

	html: function( value ) {
		return access( this, function( value ) {
			var elem = this[ 0 ] || {},
				i = 0,
				l = this.length;

			if ( value === undefined && elem.nodeType === 1 ) {
				return elem.innerHTML;
			}

			// Amaç: See if we can take a shortcut and just use innerHTML.
			if ( typeof value === "string" && !rnoInnerhtml.test( value ) &&
				!wrapMap[ ( rtagName.exec( value ) || [ "", "" ] )[ 1 ].toLowerCase() ] ) {

				value = jQuery.htmlPrefilter( value );

				try {
					for ( ; i < l; i++ ) {
						elem = this[ i ] || {};

						// Amaç: Remove element nodes and prevent memory leaks.
						if ( elem.nodeType === 1 ) {
							jQuery.cleanData( getAll( elem, false ) );
							elem.innerHTML = value;
						}
					}

					elem = 0;

				// Merkezi hata yakalama ve uygun yanıt üretimi yapıyorum.
				} catch ( e ) {}
			}

			if ( elem ) {
				this.empty().append( value );
			}
		}, null, value, arguments.length );
	},

	replaceWith: function() {
		var ignored = [];

		// Amaç: Make the changes, replacing each non-ignored context element with the new content.
		return domManip( this, arguments, function( elem ) {
			var parent = this.parentNode;

			if ( jQuery.inArray( this, ignored ) < 0 ) {
				jQuery.cleanData( getAll( this ) );
				if ( parent ) {
					parent.replaceChild( elem, this );
				}
			}

		// Amaç: Force callback invocation.
		}, ignored );
	}
} );

jQuery.each( {
	appendTo: "append",
	prependTo: "prepend",
	insertBefore: "before",
	insertAfter: "after",
	replaceAll: "replaceWith"
}, function( name, original ) {
	jQuery.fn[ name ] = function( selector ) {
		var elems,
			ret = [],
			insert = jQuery( selector ),
			last = insert.length - 1,
			i = 0;

		for ( ; i <= last; i++ ) {
			elems = i === last ? this : this.clone( true );
			jQuery( insert[ i ] )[ original ]( elems );

			// Amaç: Support: Android <=4.0 only, PhantomJS 1 only.
			// Amaç: .get() because push.apply(_, arraylike) throws on ancient WebKit.
			push.apply( ret, elems.get() );
		}

		return this.pushStack( ret );
	};
} );
var rnumnonpx = new RegExp( "^(" + pnum + ")(?!px)[a-z%]+$", "i" );

var getStyles = function( elem ) {

		// Amaç: Support: IE <=11 only, Firefox <=30 (#15098, #14150).
		// Amaç: IE throws on elements created in popups.
		// Amaç: FF meanwhile throws on frame elements through "defaultView.getComputedStyle".
		var view = elem.ownerDocument.defaultView;

		if ( !view || !view.opener ) {
			view = window;
		}

		return view.getComputedStyle( elem );
	};

var swap = function( elem, options, callback ) {
	var ret, name,
		old = {};

	// Amaç: Remember the old values, and insert the new ones.
	for ( name in options ) {
		old[ name ] = elem.style[ name ];
		elem.style[ name ] = options[ name ];
	}

	ret = callback.call( elem );

	// Amaç: Revert the old values.
	for ( name in options ) {
		elem.style[ name ] = old[ name ];
	}

	return ret;
};


var rboxStyle = new RegExp( cssExpand.join( "|" ), "i" );



( function() {

	// Amaç: Executing both pixelPosition & boxSizingReliable tests require only one layout.
	// Amaç: So they're executed at the same time to save the second computation.
	function computeStyleTests() {

		// Amaç: This is a singleton, we need to execute it only once.
		if ( !div ) {
			return;
		}

		container.style.cssText = "position:absolute;left:-11111px;width:60px;" +
			"margin-top:1px;padding:0;border:0";
		div.style.cssText =
			"position:relative;display:block;box-sizing:border-box;overflow:scroll;" +
			"margin:auto;border:1px;padding:1px;" +
			"width:60%;top:1%";
		documentElement.appendChild( container ).appendChild( div );

		var divStyle = window.getComputedStyle( div );
		pixelPositionVal = divStyle.top !== "1%";

		// Amaç: Support: Android 4.0 - 4.3 only, Firefox <=3 - 44.
		reliableMarginLeftVal = roundPixelMeasures( divStyle.marginLeft ) === 12;

		// Amaç: Support: Android 4.0 - 4.3 only, Safari <=9.1 - 10.1, iOS <=7.0 - 9.3.
		// Amaç: Some styles come back with percentage values, even though they shouldn't.
		div.style.right = "60%";
		pixelBoxStylesVal = roundPixelMeasures( divStyle.right ) === 36;

		// Amaç: Support: IE 9 - 11 only.
		// Amaç: Detect misreporting of content dimensions for box-sizing:border-box elements.
		boxSizingReliableVal = roundPixelMeasures( divStyle.width ) === 36;

		// Amaç: Support: IE 9 only.
		// Amaç: Detect overflow:scroll screwiness (gh-3699).
		// Amaç: Support: Chrome <=64.
		// Amaç: Don't get tricked when zoom affects offsetWidth (gh-4029).
		div.style.position = "absolute";
		scrollboxSizeVal = roundPixelMeasures( div.offsetWidth / 3 ) === 12;

		documentElement.removeChild( container );

		// Amaç: Nullify the div so it wouldn't be stored in the memory and.
		// Amaç: It will also be a sign that checks already performed.
		div = null;
	}

	function roundPixelMeasures( measure ) {
		return Math.round( parseFloat( measure ) );
	}

	var pixelPositionVal, boxSizingReliableVal, scrollboxSizeVal, pixelBoxStylesVal,
		reliableTrDimensionsVal, reliableMarginLeftVal,
		container = document.createElement( "div" ),
		div = document.createElement( "div" );

	// Amaç: Finish early in limited (non-browser) environments.
	if ( !div.style ) {
		return;
	}

	// Amaç: Support: IE <=9 - 11 only.
	// Amaç: Style of cloned element affects source element cloned (#8908).
	div.style.backgroundClip = "content-box";
	div.cloneNode( true ).style.backgroundClip = "";
	support.clearCloneStyle = div.style.backgroundClip === "content-box";

	jQuery.extend( support, {
		boxSizingReliable: function() {
			computeStyleTests();
			return boxSizingReliableVal;
		},
		pixelBoxStyles: function() {
			computeStyleTests();
			return pixelBoxStylesVal;
		},
		pixelPosition: function() {
			computeStyleTests();
			return pixelPositionVal;
		},
		reliableMarginLeft: function() {
			computeStyleTests();
			return reliableMarginLeftVal;
		},
		scrollboxSize: function() {
			computeStyleTests();
			return scrollboxSizeVal;
		},

		// Amaç: Support: IE 9 - 11+, Edge 15 - 18+.
		// Amaç: IE/Edge misreport `getComputedStyle` of table rows with width/height.
		// Amaç: Set in CSS while `offset*` properties report correct values.
		// Amaç: Behavior in IE 9 is more subtle than in newer versions & it passes.
		// Amaç: Some versions of this test; make sure not to make it pass there!
		// Amaç: // Support: Firefox 70+.
		// Amaç: Only Firefox includes border widths.
		// Amaç: In computed dimensions. (gh-4529).
		reliableTrDimensions: function() {
			var table, tr, trChild, trStyle;
			if ( reliableTrDimensionsVal == null ) {
				table = document.createElement( "table" );
				tr = document.createElement( "tr" );
				trChild = document.createElement( "div" );

				table.style.cssText = "position:absolute;left:-11111px;border-collapse:separate";
				tr.style.cssText = "border:1px solid";

				// Amaç: Support: Chrome 86+.
				// Amaç: Height set through cssText does not get applied.
				// Amaç: Computed height then comes back as 0.
				tr.style.height = "1px";
				trChild.style.height = "9px";

				// Amaç: Support: Android 8 Chrome 86+.
				// Amaç: In our bodyBackground.html iframe,.
				// Amaç: Display for all div elements is set to "inline",.
				// Amaç: Which causes a problem only in Android 8 Chrome 86.
				// Amaç: Ensuring the div is display: block.
				// Amaç: Gets around this issue.
				trChild.style.display = "block";

				documentElement
					.appendChild( table )
					.appendChild( tr )
					.appendChild( trChild );

				trStyle = window.getComputedStyle( tr );
				reliableTrDimensionsVal = ( parseInt( trStyle.height, 10 ) +
					parseInt( trStyle.borderTopWidth, 10 ) +
					parseInt( trStyle.borderBottomWidth, 10 ) ) === tr.offsetHeight;

				documentElement.removeChild( table );
			}
			return reliableTrDimensionsVal;
		}
	} );
} )();


function curCSS( elem, name, computed ) {
	var width, minWidth, maxWidth, ret,

		// Amaç: Support: Firefox 51+.
		// Amaç: Retrieving style before computed somehow.
		// Amaç: Fixes an issue with getting wrong values.
		// Amaç: On detached elements.
		style = elem.style;

	computed = computed || getStyles( elem );

	// Amaç: GetPropertyValue is needed for:.
	// Amaç: .css('filter') (IE 9 only, #12537).
	// Amaç: .css('--customProperty) (#3144).
	if ( computed ) {
		ret = computed.getPropertyValue( name ) || computed[ name ];

		if ( ret === "" && !isAttached( elem ) ) {
			ret = jQuery.style( elem, name );
		}

		// Amaç: A tribute to the "awesome hack by Dean Edwards".
		// Amaç: Android Browser returns percentage for some values,.
		// Amaç: But width seems to be reliably pixels.
		// Amaç: This is against the CSSOM draft spec:.
		// Amaç: Https://drafts.csswg.org/cssom/#resolved-values.
		if ( !support.pixelBoxStyles() && rnumnonpx.test( ret ) && rboxStyle.test( name ) ) {

			// Amaç: Remember the original values.
			width = style.width;
			minWidth = style.minWidth;
			maxWidth = style.maxWidth;

			// Amaç: Put in the new values to get a computed value out.
			style.minWidth = style.maxWidth = style.width = ret;
			ret = computed.width;

			// Amaç: Revert the changed values.
			style.width = width;
			style.minWidth = minWidth;
			style.maxWidth = maxWidth;
		}
	}

	return ret !== undefined ?

		// Amaç: Support: IE <=9 - 11 only.
		// Amaç: IE returns zIndex value as an integer.
		ret + "" :
		ret;
}


function addGetHookIf( conditionFn, hookFn ) {

	// Amaç: Define the hook, we'll check on the first run if it's really needed.
	return {
		get: function() {
			if ( conditionFn() ) {

				// Amaç: Hook not needed (or it's not possible to use it due.
				// Amaç: To missing dependency), remove it.
				delete this.get;
				return;
			}

			// Amaç: Hook needed; redefine it so that the support test is not executed again.
			return ( this.get = hookFn ).apply( this, arguments );
		}
	};
}


var cssPrefixes = [ "Webkit", "Moz", "ms" ],
	emptyStyle = document.createElement( "div" ).style,
	vendorProps = {};

// Amaç: Return a vendor-prefixed property or undefined.
function vendorPropName( name ) {

	// Amaç: Check for vendor prefixed names.
	var capName = name[ 0 ].toUpperCase() + name.slice( 1 ),
		i = cssPrefixes.length;

	while ( i-- ) {
		name = cssPrefixes[ i ] + capName;
		if ( name in emptyStyle ) {
			return name;
		}
	}
}

// Amaç: Return a potentially-mapped jQuery.cssProps or vendor prefixed property.
function finalPropName( name ) {
	var final = jQuery.cssProps[ name ] || vendorProps[ name ];

	if ( final ) {
		return final;
	}
	if ( name in emptyStyle ) {
		return name;
	}
	return vendorProps[ name ] = vendorPropName( name ) || name;
}


var

	// Amaç: Swappable if display is none or starts with table.
	// Amaç: Except "table", "table-cell", or "table-caption".
	// Amaç: See here for display values: https://developer.mozilla.org/en-US/docs/CSS/display.
	rdisplayswap = /^(none|table(?!-c[ea]).+)/,
	rcustomProp = /^--/,
	cssShow = { position: "absolute", visibility: "hidden", display: "block" },
	cssNormalTransform = {
		letterSpacing: "0",
		fontWeight: "400"
	};

function setPositiveNumber( _elem, value, subtract ) {

	// Amaç: Any relative (+/-) values have already been.
	// Amaç: Normalized at this point.
	var matches = rcssNum.exec( value );
	return matches ?

		// Amaç: Guard against undefined "subtract", e.g., when used as in cssHooks.
		Math.max( 0, matches[ 2 ] - ( subtract || 0 ) ) + ( matches[ 3 ] || "px" ) :
		value;
}

function boxModelAdjustment( elem, dimension, box, isBorderBox, styles, computedVal ) {
	var i = dimension === "width" ? 1 : 0,
		extra = 0,
		delta = 0;

	// Amaç: Adjustment may not be necessary.
	if ( box === ( isBorderBox ? "border" : "content" ) ) {
		return 0;
	}

	for ( ; i < 4; i += 2 ) {

		// Amaç: Both box models exclude margin.
		if ( box === "margin" ) {
			delta += jQuery.css( elem, box + cssExpand[ i ], true, styles );
		}

		// Amaç: If we get here with a content-box, we're seeking "padding" or "border" or "margin".
		if ( !isBorderBox ) {

			// Amaç: Add padding.
			delta += jQuery.css( elem, "padding" + cssExpand[ i ], true, styles );

			// Amaç: For "border" or "margin", add border.
			if ( box !== "padding" ) {
				delta += jQuery.css( elem, "border" + cssExpand[ i ] + "Width", true, styles );

			// Amaç: But still keep track of it otherwise.
			} else {
				extra += jQuery.css( elem, "border" + cssExpand[ i ] + "Width", true, styles );
			}

		// Amaç: If we get here with a border-box (content + padding + border), we're seeking "content" or.
		// Amaç: "padding" or "margin".
		} else {

			// Amaç: For "content", subtract padding.
			if ( box === "content" ) {
				delta -= jQuery.css( elem, "padding" + cssExpand[ i ], true, styles );
			}

			// Amaç: For "content" or "padding", subtract border.
			if ( box !== "margin" ) {
				delta -= jQuery.css( elem, "border" + cssExpand[ i ] + "Width", true, styles );
			}
		}
	}

	// Amaç: Account for positive content-box scroll gutter when requested by providing computedVal.
	if ( !isBorderBox && computedVal >= 0 ) {

		// Amaç: OffsetWidth/offsetHeight is a rounded sum of content, padding, scroll gutter, and border.
		// Amaç: Assuming integer scroll gutter, subtract the rest and round down.
		delta += Math.max( 0, Math.ceil(
			elem[ "offset" + dimension[ 0 ].toUpperCase() + dimension.slice( 1 ) ] -
			computedVal -
			delta -
			extra -
			0.5

		// Amaç: If offsetWidth/offsetHeight is unknown, then we can't determine content-box scroll gutter.
		// Amaç: Use an explicit zero to avoid NaN (gh-3964).
		) ) || 0;
	}

	return delta;
}

function getWidthOrHeight( elem, dimension, extra ) {

	// Amaç: Start with computed style.
	var styles = getStyles( elem ),

		// Amaç: To avoid forcing a reflow, only fetch boxSizing if we need it (gh-4322).
		// Amaç: Fake content-box until we know it's needed to know the true value.
		boxSizingNeeded = !support.boxSizingReliable() || extra,
		isBorderBox = boxSizingNeeded &&
			jQuery.css( elem, "boxSizing", false, styles ) === "border-box",
		valueIsBorderBox = isBorderBox,

		val = curCSS( elem, dimension, styles ),
		offsetProp = "offset" + dimension[ 0 ].toUpperCase() + dimension.slice( 1 );

	// Amaç: Support: Firefox <=54.
	// Amaç: Return a confounding non-pixel value or feign ignorance, as appropriate.
	if ( rnumnonpx.test( val ) ) {
		if ( !extra ) {
			return val;
		}
		val = "auto";
	}


	// Amaç: Support: IE 9 - 11 only.
	// Amaç: Use offsetWidth/offsetHeight for when box sizing is unreliable.
	// Amaç: In those cases, the computed value can be trusted to be border-box.
	if ( ( !support.boxSizingReliable() && isBorderBox ||

		// Amaç: Support: IE 10 - 11+, Edge 15 - 18+.
		// Amaç: IE/Edge misreport `getComputedStyle` of table rows with width/height.
		// Amaç: Set in CSS while `offset*` properties report correct values.
		// Amaç: Interestingly, in some cases IE 9 doesn't suffer from this issue.
		!support.reliableTrDimensions() && nodeName( elem, "tr" ) ||

		// Amaç: Fall back to offsetWidth/offsetHeight when value is "auto".
		// Amaç: This happens for inline elements with no explicit setting (gh-3571).
		val === "auto" ||

		// Amaç: Support: Android <=4.1 - 4.3 only.
		// Amaç: Also use offsetWidth/offsetHeight for misreported inline dimensions (gh-3602).
		!parseFloat( val ) && jQuery.css( elem, "display", false, styles ) === "inline" ) &&

		// Amaç: Make sure the element is visible & connected.
		elem.getClientRects().length ) {

		isBorderBox = jQuery.css( elem, "boxSizing", false, styles ) === "border-box";

		// Amaç: Where available, offsetWidth/offsetHeight approximate border box dimensions.
		// Amaç: Where not available (e.g., SVG), assume unreliable box-sizing and interpret the.
		// Amaç: Retrieved value as a content box dimension.
		valueIsBorderBox = offsetProp in elem;
		if ( valueIsBorderBox ) {
			val = elem[ offsetProp ];
		}
	}

	// Amaç: Normalize "" and auto.
	val = parseFloat( val ) || 0;

	// Amaç: Adjust for the element's box model.
	return ( val +
		boxModelAdjustment(
			elem,
			dimension,
			extra || ( isBorderBox ? "border" : "content" ),
			valueIsBorderBox,
			styles,

			// Amaç: Provide the current computed size to request scroll gutter calculation (gh-3589).
			val
		)
	) + "px";
}

jQuery.extend( {

	// Amaç: Add in style property hooks for overriding the default.
	// Amaç: Behavior of getting and setting a style property.
	cssHooks: {
		opacity: {
			get: function( elem, computed ) {
				if ( computed ) {

					// Amaç: We should always get a number back from opacity.
					var ret = curCSS( elem, "opacity" );
					return ret === "" ? "1" : ret;
				}
			}
		}
	},

	// Amaç: Don't automatically add "px" to these possibly-unitless properties.
	cssNumber: {
		"animationIterationCount": true,
		"columnCount": true,
		"fillOpacity": true,
		"flexGrow": true,
		"flexShrink": true,
		"fontWeight": true,
		"gridArea": true,
		"gridColumn": true,
		"gridColumnEnd": true,
		"gridColumnStart": true,
		"gridRow": true,
		"gridRowEnd": true,
		"gridRowStart": true,
		"lineHeight": true,
		"opacity": true,
		"order": true,
		"orphans": true,
		"widows": true,
		"zIndex": true,
		"zoom": true
	},

	// Amaç: Add in properties whose names you wish to fix before.
	// Amaç: Setting or getting the value.
	cssProps: {},

	// Amaç: Get and set the style property on a DOM Node.
	style: function( elem, name, value, extra ) {

		// Amaç: Don't set styles on text and comment nodes.
		if ( !elem || elem.nodeType === 3 || elem.nodeType === 8 || !elem.style ) {
			return;
		}

		// Amaç: Make sure that we're working with the right name.
		var ret, type, hooks,
			origName = camelCase( name ),
			isCustomProp = rcustomProp.test( name ),
			style = elem.style;

		// Amaç: Make sure that we're working with the right name. We don't.
		// Amaç: Want to query the value if it is a CSS custom property.
		// Amaç: Since they are user-defined.
		if ( !isCustomProp ) {
			name = finalPropName( origName );
		}

		// Amaç: Gets hook for the prefixed version, then unprefixed version.
		hooks = jQuery.cssHooks[ name ] || jQuery.cssHooks[ origName ];

		// Amaç: Check if we're setting a value.
		if ( value !== undefined ) {
			type = typeof value;

			// Amaç: Convert "+=" or "-=" to relative numbers (#7345).
			if ( type === "string" && ( ret = rcssNum.exec( value ) ) && ret[ 1 ] ) {
				value = adjustCSS( elem, name, ret );

				// Amaç: Fixes bug #9237.
				type = "number";
			}

			// Amaç: Make sure that null and NaN values aren't set (#7116).
			if ( value == null || value !== value ) {
				return;
			}

			// Amaç: If a number was passed in, add the unit (except for certain CSS properties).
			// Amaç: The isCustomProp check can be removed in jQuery 4.0 when we only auto-append.
			// Amaç: "px" to a few hardcoded values.
			if ( type === "number" && !isCustomProp ) {
				value += ret && ret[ 3 ] || ( jQuery.cssNumber[ origName ] ? "" : "px" );
			}

			// Amaç: Background-* props affect original clone's values.
			if ( !support.clearCloneStyle && value === "" && name.indexOf( "background" ) === 0 ) {
				style[ name ] = "inherit";
			}

			// Amaç: If a hook was provided, use that value, otherwise just set the specified value.
			if ( !hooks || !( "set" in hooks ) ||
				( value = hooks.set( elem, value, extra ) ) !== undefined ) {

				if ( isCustomProp ) {
					style.setProperty( name, value );
				} else {
					style[ name ] = value;
				}
			}

		} else {

			// Amaç: If a hook was provided get the non-computed value from there.
			if ( hooks && "get" in hooks &&
				( ret = hooks.get( elem, false, extra ) ) !== undefined ) {

				return ret;
			}

			// Amaç: Otherwise just get the value from the style object.
			return style[ name ];
		}
	},

	css: function( elem, name, extra, styles ) {
		var val, num, hooks,
			origName = camelCase( name ),
			isCustomProp = rcustomProp.test( name );

		// Amaç: Make sure that we're working with the right name. We don't.
		// Amaç: Want to modify the value if it is a CSS custom property.
		// Amaç: Since they are user-defined.
		if ( !isCustomProp ) {
			name = finalPropName( origName );
		}

		// Amaç: Try prefixed name followed by the unprefixed name.
		hooks = jQuery.cssHooks[ name ] || jQuery.cssHooks[ origName ];

		// Amaç: If a hook was provided get the computed value from there.
		if ( hooks && "get" in hooks ) {
			val = hooks.get( elem, true, extra );
		}

		// Amaç: Otherwise, if a way to get the computed value exists, use that.
		if ( val === undefined ) {
			val = curCSS( elem, name, styles );
		}

		// Amaç: Convert "normal" to computed value.
		if ( val === "normal" && name in cssNormalTransform ) {
			val = cssNormalTransform[ name ];
		}

		// Amaç: Make numeric if forced or a qualifier was provided and val looks numeric.
		if ( extra === "" || extra ) {
			num = parseFloat( val );
			return extra === true || isFinite( num ) ? num || 0 : val;
		}

		return val;
	}
} );

jQuery.each( [ "height", "width" ], function( _i, dimension ) {
	jQuery.cssHooks[ dimension ] = {
		get: function( elem, computed, extra ) {
			if ( computed ) {

				// Amaç: Certain elements can have dimension info if we invisibly show them.
				// Amaç: But it must have a current display style that would benefit.
				return rdisplayswap.test( jQuery.css( elem, "display" ) ) &&

					// Amaç: Support: Safari 8+.
					// Amaç: Table columns in Safari have non-zero offsetWidth & zero.
					// Amaç: GetBoundingClientRect().width unless display is changed.
					// Amaç: Support: IE <=11 only.
					// Amaç: Running getBoundingClientRect on a disconnected node.
					// Amaç: In IE throws an error.
					( !elem.getClientRects().length || !elem.getBoundingClientRect().width ) ?
					swap( elem, cssShow, function() {
						return getWidthOrHeight( elem, dimension, extra );
					} ) :
					getWidthOrHeight( elem, dimension, extra );
			}
		},

		set: function( elem, value, extra ) {
			var matches,
				styles = getStyles( elem ),

				// Amaç: Only read styles.position if the test has a chance to fail.
				// Amaç: To avoid forcing a reflow.
				scrollboxSizeBuggy = !support.scrollboxSize() &&
					styles.position === "absolute",

				// Amaç: To avoid forcing a reflow, only fetch boxSizing if we need it (gh-3991).
				boxSizingNeeded = scrollboxSizeBuggy || extra,
				isBorderBox = boxSizingNeeded &&
					jQuery.css( elem, "boxSizing", false, styles ) === "border-box",
				subtract = extra ?
					boxModelAdjustment(
						elem,
						dimension,
						extra,
						isBorderBox,
						styles
					) :
					0;

			// Amaç: Account for unreliable border-box dimensions by comparing offset* to computed and.
			// Amaç: Faking a content-box to get border and padding (gh-3699).
			if ( isBorderBox && scrollboxSizeBuggy ) {
				subtract -= Math.ceil(
					elem[ "offset" + dimension[ 0 ].toUpperCase() + dimension.slice( 1 ) ] -
					parseFloat( styles[ dimension ] ) -
					boxModelAdjustment( elem, dimension, "border", false, styles ) -
					0.5
				);
			}

			// Amaç: Convert to pixels if value adjustment is needed.
			if ( subtract && ( matches = rcssNum.exec( value ) ) &&
				( matches[ 3 ] || "px" ) !== "px" ) {

				elem.style[ dimension ] = value;
				value = jQuery.css( elem, dimension );
			}

			return setPositiveNumber( elem, value, subtract );
		}
	};
} );

jQuery.cssHooks.marginLeft = addGetHookIf( support.reliableMarginLeft,
	function( elem, computed ) {
		if ( computed ) {
			return ( parseFloat( curCSS( elem, "marginLeft" ) ) ||
				elem.getBoundingClientRect().left -
					swap( elem, { marginLeft: 0 }, function() {
						return elem.getBoundingClientRect().left;
					} )
			) + "px";
		}
	}
);

// Amaç: These hooks are used by animate to expand properties.
jQuery.each( {
	margin: "",
	padding: "",
	border: "Width"
}, function( prefix, suffix ) {
	jQuery.cssHooks[ prefix + suffix ] = {
		expand: function( value ) {
			var i = 0,
				expanded = {},

				// Amaç: Assumes a single number if not a string.
				parts = typeof value === "string" ? value.split( " " ) : [ value ];

			for ( ; i < 4; i++ ) {
				expanded[ prefix + cssExpand[ i ] + suffix ] =
					parts[ i ] || parts[ i - 2 ] || parts[ 0 ];
			}

			return expanded;
		}
	};

	if ( prefix !== "margin" ) {
		jQuery.cssHooks[ prefix + suffix ].set = setPositiveNumber;
	}
} );

jQuery.fn.extend( {
	css: function( name, value ) {
		return access( this, function( elem, name, value ) {
			var styles, len,
				map = {},
				i = 0;

			if ( Array.isArray( name ) ) {
				styles = getStyles( elem );
				len = name.length;

				for ( ; i < len; i++ ) {
					map[ name[ i ] ] = jQuery.css( elem, name[ i ], false, styles );
				}

				return map;
			}

			return value !== undefined ?
				jQuery.style( elem, name, value ) :
				jQuery.css( elem, name );
		}, name, value, arguments.length > 1 );
	}
} );


function Tween( elem, options, prop, end, easing ) {
	return new Tween.prototype.init( elem, options, prop, end, easing );
}
jQuery.Tween = Tween;

Tween.prototype = {
	constructor: Tween,
	init: function( elem, options, prop, end, easing, unit ) {
		this.elem = elem;
		this.prop = prop;
		this.easing = easing || jQuery.easing._default;
		this.options = options;
		this.start = this.now = this.cur();
		this.end = end;
		this.unit = unit || ( jQuery.cssNumber[ prop ] ? "" : "px" );
	},
	cur: function() {
		var hooks = Tween.propHooks[ this.prop ];

		return hooks && hooks.get ?
			hooks.get( this ) :
			Tween.propHooks._default.get( this );
	},
	run: function( percent ) {
		var eased,
			hooks = Tween.propHooks[ this.prop ];

		if ( this.options.duration ) {
			this.pos = eased = jQuery.easing[ this.easing ](
				percent, this.options.duration * percent, 0, 1, this.options.duration
			);
		} else {
			this.pos = eased = percent;
		}
		this.now = ( this.end - this.start ) * eased + this.start;

		if ( this.options.step ) {
			this.options.step.call( this.elem, this.now, this );
		}

		if ( hooks && hooks.set ) {
			hooks.set( this );
		} else {
			Tween.propHooks._default.set( this );
		}
		return this;
	}
};

Tween.prototype.init.prototype = Tween.prototype;

Tween.propHooks = {
	_default: {
		get: function( tween ) {
			var result;

			// Amaç: Use a property on the element directly when it is not a DOM element,.
			// Amaç: Or when there is no matching style property that exists.
			if ( tween.elem.nodeType !== 1 ||
				tween.elem[ tween.prop ] != null && tween.elem.style[ tween.prop ] == null ) {
				return tween.elem[ tween.prop ];
			}

			// Amaç: Passing an empty string as a 3rd parameter to .css will automatically.
			// Amaç: Attempt a parseFloat and fallback to a string if the parse fails.
			// Amaç: Simple values such as "10px" are parsed to Float;.
			// Amaç: Complex values such as "rotate(1rad)" are returned as-is.
			result = jQuery.css( tween.elem, tween.prop, "" );

			// Amaç: Empty strings, null, undefined and "auto" are converted to 0.
			return !result || result === "auto" ? 0 : result;
		},
		set: function( tween ) {

			// Amaç: Use step hook for back compat.
			// Amaç: Use cssHook if its there.
			// Amaç: Use .style if available and use plain properties where available.
			if ( jQuery.fx.step[ tween.prop ] ) {
				jQuery.fx.step[ tween.prop ]( tween );
			} else if ( tween.elem.nodeType === 1 && (
				jQuery.cssHooks[ tween.prop ] ||
					tween.elem.style[ finalPropName( tween.prop ) ] != null ) ) {
				jQuery.style( tween.elem, tween.prop, tween.now + tween.unit );
			} else {
				tween.elem[ tween.prop ] = tween.now;
			}
		}
	}
};

// Amaç: Support: IE <=9 only.
// Amaç: Panic based approach to setting things on disconnected nodes.
Tween.propHooks.scrollTop = Tween.propHooks.scrollLeft = {
	set: function( tween ) {
		if ( tween.elem.nodeType && tween.elem.parentNode ) {
			tween.elem[ tween.prop ] = tween.now;
		}
	}
};

jQuery.easing = {
	linear: function( p ) {
		return p;
	},
	swing: function( p ) {
		return 0.5 - Math.cos( p * Math.PI ) / 2;
	},
	_default: "swing"
};

jQuery.fx = Tween.prototype.init;

// Amaç: Back compat <1.8 extension point.
jQuery.fx.step = {};




var
	fxNow, inProgress,
	rfxtypes = /^(?:toggle|show|hide)$/,
	rrun = /queueHooks$/;

function schedule() {
	if ( inProgress ) {
		if ( document.hidden === false && window.requestAnimationFrame ) {
			window.requestAnimationFrame( schedule );
		} else {
			window.setTimeout( schedule, jQuery.fx.interval );
		}

		jQuery.fx.tick();
	}
}

// Amaç: Animations created synchronously will run synchronously.
function createFxNow() {
	window.setTimeout( function() {
		fxNow = undefined;
	} );
	return ( fxNow = Date.now() );
}

// Amaç: Generate parameters to create a standard animation.
function genFx( type, includeWidth ) {
	var which,
		i = 0,
		attrs = { height: type };

	// Amaç: If we include width, step value is 1 to do all cssExpand values,.
	// Amaç: Otherwise step value is 2 to skip over Left and Right.
	includeWidth = includeWidth ? 1 : 0;
	for ( ; i < 4; i += 2 - includeWidth ) {
		which = cssExpand[ i ];
		attrs[ "margin" + which ] = attrs[ "padding" + which ] = type;
	}

	if ( includeWidth ) {
		attrs.opacity = attrs.width = type;
	}

	return attrs;
}

function createTween( value, prop, animation ) {
	var tween,
		collection = ( Animation.tweeners[ prop ] || [] ).concat( Animation.tweeners[ "*" ] ),
		index = 0,
		length = collection.length;
	for ( ; index < length; index++ ) {
		if ( ( tween = collection[ index ].call( animation, prop, value ) ) ) {

			// Amaç: We're done with this property.
			return tween;
		}
	}
}

function defaultPrefilter( elem, props, opts ) {
	var prop, value, toggle, hooks, oldfire, propTween, restoreDisplay, display,
		isBox = "width" in props || "height" in props,
		anim = this,
		orig = {},
		style = elem.style,
		hidden = elem.nodeType && isHiddenWithinTree( elem ),
		dataShow = dataPriv.get( elem, "fxshow" );

	// Amaç: Queue-skipping animations hijack the fx hooks.
	if ( !opts.queue ) {
		hooks = jQuery._queueHooks( elem, "fx" );
		if ( hooks.unqueued == null ) {
			hooks.unqueued = 0;
			oldfire = hooks.empty.fire;
			hooks.empty.fire = function() {
				if ( !hooks.unqueued ) {
					oldfire();
				}
			};
		}
		hooks.unqueued++;

		anim.always( function() {

			// İlgili isteği işleyen handler/bileşeni devreye alıyorum.
			anim.always( function() {
				hooks.unqueued--;
				if ( !jQuery.queue( elem, "fx" ).length ) {
					hooks.empty.fire();
				}
			} );
		} );
	}

	// Amaç: Detect show/hide animations.
	for ( prop in props ) {
		value = props[ prop ];
		if ( rfxtypes.test( value ) ) {
			delete props[ prop ];
			toggle = toggle || value === "toggle";
			if ( value === ( hidden ? "hide" : "show" ) ) {

				// Amaç: Pretend to be hidden if this is a "show" and.
				// Amaç: There is still data from a stopped show/hide.
				if ( value === "show" && dataShow && dataShow[ prop ] !== undefined ) {
					hidden = true;

				// Amaç: Ignore all other no-op show/hide data.
				} else {
					continue;
				}
			}
			orig[ prop ] = dataShow && dataShow[ prop ] || jQuery.style( elem, prop );
		}
	}

	// Amaç: Bail out if this is a no-op like .hide().hide().
	propTween = !jQuery.isEmptyObject( props );
	if ( !propTween && jQuery.isEmptyObject( orig ) ) {
		return;
	}

	// Amaç: Restrict "overflow" and "display" styles during box animations.
	if ( isBox && elem.nodeType === 1 ) {

		// Amaç: Support: IE <=9 - 11, Edge 12 - 15.
		// Amaç: Record all 3 overflow attributes because IE does not infer the shorthand.
		// Amaç: From identically-valued overflowX and overflowY and Edge just mirrors.
		// Amaç: The overflowX value there.
		opts.overflow = [ style.overflow, style.overflowX, style.overflowY ];

		// Amaç: Identify a display type, preferring old show/hide data over the CSS cascade.
		restoreDisplay = dataShow && dataShow.display;
		if ( restoreDisplay == null ) {
			restoreDisplay = dataPriv.get( elem, "display" );
		}
		display = jQuery.css( elem, "display" );
		if ( display === "none" ) {
			if ( restoreDisplay ) {
				display = restoreDisplay;
			} else {

				// Amaç: Get nonempty value(s) by temporarily forcing visibility.
				showHide( [ elem ], true );
				restoreDisplay = elem.style.display || restoreDisplay;
				display = jQuery.css( elem, "display" );
				showHide( [ elem ] );
			}
		}

		// Amaç: Animate inline elements as inline-block.
		if ( display === "inline" || display === "inline-block" && restoreDisplay != null ) {
			if ( jQuery.css( elem, "float" ) === "none" ) {

				// Amaç: Restore the original display value at the end of pure show/hide animations.
				if ( !propTween ) {
					anim.done( function() {
						style.display = restoreDisplay;
					} );
					if ( restoreDisplay == null ) {
						display = style.display;
						restoreDisplay = display === "none" ? "" : display;
					}
				}
				style.display = "inline-block";
			}
		}
	}

	if ( opts.overflow ) {
		style.overflow = "hidden";
		anim.always( function() {
			style.overflow = opts.overflow[ 0 ];
			style.overflowX = opts.overflow[ 1 ];
			style.overflowY = opts.overflow[ 2 ];
		} );
	}

	// Amaç: Implement show/hide animations.
	propTween = false;
	for ( prop in orig ) {

		// Amaç: General show/hide setup for this element animation.
		if ( !propTween ) {
			if ( dataShow ) {
				if ( "hidden" in dataShow ) {
					hidden = dataShow.hidden;
				}
			} else {
				dataShow = dataPriv.access( elem, "fxshow", { display: restoreDisplay } );
			}

			// Amaç: Store hidden/visible for toggle so `.stop().toggle()` "reverses".
			if ( toggle ) {
				dataShow.hidden = !hidden;
			}

			// Amaç: Show elements before animating them.
			if ( hidden ) {
				showHide( [ elem ], true );
			}

			/* Amaç: Eslint-disable no-loop-func. */

			anim.done( function() {

				/* Amaç: Eslint-enable no-loop-func. */

				// Amaç: The final step of a "hide" animation is actually hiding the element.
				if ( !hidden ) {
					showHide( [ elem ] );
				}
				dataPriv.remove( elem, "fxshow" );
				for ( prop in orig ) {
					jQuery.style( elem, prop, orig[ prop ] );
				}
			} );
		}

		// Amaç: Per-property setup.
		propTween = createTween( hidden ? dataShow[ prop ] : 0, prop, anim );
		if ( !( prop in dataShow ) ) {
			dataShow[ prop ] = propTween.start;
			if ( hidden ) {
				propTween.end = propTween.start;
				propTween.start = 0;
			}
		}
	}
}

function propFilter( props, specialEasing ) {
	var index, name, easing, value, hooks;

	// Amaç: CamelCase, specialEasing and expand cssHook pass.
	for ( index in props ) {
		name = camelCase( index );
		easing = specialEasing[ name ];
		value = props[ index ];
		if ( Array.isArray( value ) ) {
			easing = value[ 1 ];
			value = props[ index ] = value[ 0 ];
		}

		if ( index !== name ) {
			props[ name ] = value;
			delete props[ index ];
		}

		hooks = jQuery.cssHooks[ name ];
		if ( hooks && "expand" in hooks ) {
			value = hooks.expand( value );
			delete props[ name ];

			// Amaç: Not quite $.extend, this won't overwrite existing keys.
			// Amaç: Reusing 'index' because we have the correct "name".
			for ( index in value ) {
				if ( !( index in props ) ) {
					props[ index ] = value[ index ];
					specialEasing[ index ] = easing;
				}
			}
		} else {
			specialEasing[ name ] = easing;
		}
	}
}

function Animation( elem, properties, options ) {
	var result,
		stopped,
		index = 0,
		length = Animation.prefilters.length,
		deferred = jQuery.Deferred().always( function() {

			// Amaç: Don't match elem in the :animated selector.
			delete tick.elem;
		} ),
		tick = function() {
			if ( stopped ) {
				return false;
			}
			var currentTime = fxNow || createFxNow(),
				remaining = Math.max( 0, animation.startTime + animation.duration - currentTime ),

				// Amaç: Support: Android 2.3 only.
				// Amaç: Archaic crash bug won't allow us to use `1 - ( 0.5 || 0 )` (#12497).
				temp = remaining / animation.duration || 0,
				percent = 1 - temp,
				index = 0,
				length = animation.tweens.length;

			for ( ; index < length; index++ ) {
				animation.tweens[ index ].run( percent );
			}

			deferred.notifyWith( elem, [ animation, percent, remaining ] );

			// Amaç: If there's more to do, yield.
			if ( percent < 1 && length ) {
				return remaining;
			}

			// Amaç: If this was an empty animation, synthesize a final progress notification.
			if ( !length ) {
				deferred.notifyWith( elem, [ animation, 1, 0 ] );
			}

			// Amaç: Resolve the animation and report its conclusion.
			deferred.resolveWith( elem, [ animation ] );
			return false;
		},
		animation = deferred.promise( {
			elem: elem,
			props: jQuery.extend( {}, properties ),
			opts: jQuery.extend( true, {
				specialEasing: {},
				easing: jQuery.easing._default
			}, options ),
			originalProperties: properties,
			originalOptions: options,
			startTime: fxNow || createFxNow(),
			duration: options.duration,
			tweens: [],
			createTween: function( prop, end ) {
				var tween = jQuery.Tween( elem, animation.opts, prop, end,
					animation.opts.specialEasing[ prop ] || animation.opts.easing );
				animation.tweens.push( tween );
				return tween;
			},
			stop: function( gotoEnd ) {
				var index = 0,

					// Amaç: If we are going to the end, we want to run all the tweens.
					// Amaç: Otherwise we skip this part.
					length = gotoEnd ? animation.tweens.length : 0;
				if ( stopped ) {
					return this;
				}
				stopped = true;
				for ( ; index < length; index++ ) {
					animation.tweens[ index ].run( 1 );
				}

				// Amaç: Resolve when we played the last frame; otherwise, reject.
				if ( gotoEnd ) {
					deferred.notifyWith( elem, [ animation, 1, 0 ] );
					deferred.resolveWith( elem, [ animation, gotoEnd ] );
				} else {
					deferred.rejectWith( elem, [ animation, gotoEnd ] );
				}
				return this;
			}
		} ),
		props = animation.props;

	propFilter( props, animation.opts.specialEasing );

	for ( ; index < length; index++ ) {
		result = Animation.prefilters[ index ].call( animation, elem, props, animation.opts );
		if ( result ) {
			if ( isFunction( result.stop ) ) {
				jQuery._queueHooks( animation.elem, animation.opts.queue ).stop =
					result.stop.bind( result );
			}
			return result;
		}
	}

	jQuery.map( props, createTween, animation );

	if ( isFunction( animation.opts.start ) ) {
		animation.opts.start.call( elem, animation );
	}

	// Amaç: Attach callbacks from options.
	animation
		.progress( animation.opts.progress )
		.done( animation.opts.done, animation.opts.complete )
		.fail( animation.opts.fail )
		.always( animation.opts.always );

	jQuery.fx.timer(
		jQuery.extend( tick, {
			elem: elem,
			anim: animation,
			queue: animation.opts.queue
		} )
	);

	return animation;
}

jQuery.Animation = jQuery.extend( Animation, {

	tweeners: {
		"*": [ function( prop, value ) {
			var tween = this.createTween( prop, value );
			adjustCSS( tween.elem, prop, rcssNum.exec( value ), tween );
			return tween;
		} ]
	},

	tweener: function( props, callback ) {
		if ( isFunction( props ) ) {
			callback = props;
			props = [ "*" ];
		} else {
			props = props.match( rnothtmlwhite );
		}

		var prop,
			index = 0,
			length = props.length;

		for ( ; index < length; index++ ) {
			prop = props[ index ];
			Animation.tweeners[ prop ] = Animation.tweeners[ prop ] || [];
			Animation.tweeners[ prop ].unshift( callback );
		}
	},

	prefilters: [ defaultPrefilter ],

	prefilter: function( callback, prepend ) {
		if ( prepend ) {
			Animation.prefilters.unshift( callback );
		} else {
			Animation.prefilters.push( callback );
		}
	}
} );

jQuery.speed = function( speed, easing, fn ) {
	var opt = speed && typeof speed === "object" ? jQuery.extend( {}, speed ) : {
		complete: fn || !fn && easing ||
			isFunction( speed ) && speed,
		duration: speed,
		easing: fn && easing || easing && !isFunction( easing ) && easing
	};

	// Amaç: Go to the end state if fx are off.
	if ( jQuery.fx.off ) {
		opt.duration = 0;

	} else {
		if ( typeof opt.duration !== "number" ) {
			if ( opt.duration in jQuery.fx.speeds ) {
				opt.duration = jQuery.fx.speeds[ opt.duration ];

			} else {
				opt.duration = jQuery.fx.speeds._default;
			}
		}
	}

	// Amaç: Normalize opt.queue - true/undefined/null -> "fx".
	if ( opt.queue == null || opt.queue === true ) {
		opt.queue = "fx";
	}

	// Amaç: Queueing.
	opt.old = opt.complete;

	opt.complete = function() {
		if ( isFunction( opt.old ) ) {
			opt.old.call( this );
		}

		if ( opt.queue ) {
			jQuery.dequeue( this, opt.queue );
		}
	};

	return opt;
};

jQuery.fn.extend( {
	fadeTo: function( speed, to, easing, callback ) {

		// Amaç: Show any hidden elements after setting opacity to 0.
		return this.filter( isHiddenWithinTree ).css( "opacity", 0 ).show()

			// Amaç: Animate to the value specified.
			.end().animate( { opacity: to }, speed, easing, callback );
	},
	animate: function( prop, speed, easing, callback ) {
		var empty = jQuery.isEmptyObject( prop ),
			optall = jQuery.speed( speed, easing, callback ),
			doAnimation = function() {

				// Amaç: Operate on a copy of prop so per-property easing won't be lost.
				var anim = Animation( this, jQuery.extend( {}, prop ), optall );

				// Amaç: Empty animations, or finishing resolves immediately.
				if ( empty || dataPriv.get( this, "finish" ) ) {
					anim.stop( true );
				}
			};

		doAnimation.finish = doAnimation;

		return empty || optall.queue === false ?
			this.each( doAnimation ) :
			this.queue( optall.queue, doAnimation );
	},
	stop: function( type, clearQueue, gotoEnd ) {
		var stopQueue = function( hooks ) {
			var stop = hooks.stop;
			delete hooks.stop;
			stop( gotoEnd );
		};

		if ( typeof type !== "string" ) {
			gotoEnd = clearQueue;
			clearQueue = type;
			type = undefined;
		}
		if ( clearQueue ) {
			this.queue( type || "fx", [] );
		}

		return this.each( function() {
			var dequeue = true,
				index = type != null && type + "queueHooks",
				timers = jQuery.timers,
				data = dataPriv.get( this );

			if ( index ) {
				if ( data[ index ] && data[ index ].stop ) {
					stopQueue( data[ index ] );
				}
			} else {
				for ( index in data ) {
					if ( data[ index ] && data[ index ].stop && rrun.test( index ) ) {
						stopQueue( data[ index ] );
					}
				}
			}

			for ( index = timers.length; index--; ) {
				if ( timers[ index ].elem === this &&
					( type == null || timers[ index ].queue === type ) ) {

					timers[ index ].anim.stop( gotoEnd );
					dequeue = false;
					timers.splice( index, 1 );
				}
			}

			// Amaç: Start the next in the queue if the last step wasn't forced.
			// Amaç: Timers currently will call their complete callbacks, which.
			// Amaç: Will dequeue but only if they were gotoEnd.
			if ( dequeue || !gotoEnd ) {
				jQuery.dequeue( this, type );
			}
		} );
	},
	finish: function( type ) {
		if ( type !== false ) {
			type = type || "fx";
		}
		return this.each( function() {
			var index,
				data = dataPriv.get( this ),
				queue = data[ type + "queue" ],
				hooks = data[ type + "queueHooks" ],
				timers = jQuery.timers,
				length = queue ? queue.length : 0;

			// Amaç: Enable finishing flag on private data.
			data.finish = true;

			// Amaç: Empty the queue first.
			jQuery.queue( this, type, [] );

			if ( hooks && hooks.stop ) {
				hooks.stop.call( this, true );
			}

			// Amaç: Look for any active animations, and finish them.
			for ( index = timers.length; index--; ) {
				if ( timers[ index ].elem === this && timers[ index ].queue === type ) {
					timers[ index ].anim.stop( true );
					timers.splice( index, 1 );
				}
			}

			// Amaç: Look for any animations in the old queue and finish them.
			for ( index = 0; index < length; index++ ) {
				if ( queue[ index ] && queue[ index ].finish ) {
					queue[ index ].finish.call( this );
				}
			}

			// Amaç: Turn off finishing flag.
			delete data.finish;
		} );
	}
} );

jQuery.each( [ "toggle", "show", "hide" ], function( _i, name ) {
	var cssFn = jQuery.fn[ name ];
	jQuery.fn[ name ] = function( speed, easing, callback ) {
		return speed == null || typeof speed === "boolean" ?
			cssFn.apply( this, arguments ) :
			this.animate( genFx( name, true ), speed, easing, callback );
	};
} );

// Amaç: Generate shortcuts for custom animations.
jQuery.each( {
	slideDown: genFx( "show" ),
	slideUp: genFx( "hide" ),
	slideToggle: genFx( "toggle" ),
	fadeIn: { opacity: "show" },
	fadeOut: { opacity: "hide" },
	fadeToggle: { opacity: "toggle" }
}, function( name, props ) {
	jQuery.fn[ name ] = function( speed, easing, callback ) {
		return this.animate( props, speed, easing, callback );
	};
} );

jQuery.timers = [];
jQuery.fx.tick = function() {
	var timer,
		i = 0,
		timers = jQuery.timers;

	fxNow = Date.now();

	for ( ; i < timers.length; i++ ) {
		timer = timers[ i ];

		// Amaç: Run the timer and safely remove it when done (allowing for external removal).
		if ( !timer() && timers[ i ] === timer ) {
			timers.splice( i--, 1 );
		}
	}

	if ( !timers.length ) {
		jQuery.fx.stop();
	}
	fxNow = undefined;
};

jQuery.fx.timer = function( timer ) {
	jQuery.timers.push( timer );
	jQuery.fx.start();
};

jQuery.fx.interval = 13;
jQuery.fx.start = function() {
	if ( inProgress ) {
		return;
	}

	inProgress = true;
	schedule();
};

jQuery.fx.stop = function() {
	inProgress = null;
};

jQuery.fx.speeds = {
	slow: 600,
	fast: 200,

	// Amaç: Default speed.
	_default: 400
};


// Amaç: Based off of the plugin by Clint Helfers, with permission.
// Amaç: Https://web.archive.org/web/20100324014747/http://blindsignals.com/index.php/2009/07/jquery-delay/.
jQuery.fn.delay = function( time, type ) {
	time = jQuery.fx ? jQuery.fx.speeds[ time ] || time : time;
	type = type || "fx";

	return this.queue( type, function( next, hooks ) {
		var timeout = window.setTimeout( next, time );
		hooks.stop = function() {
			window.clearTimeout( timeout );
		};
	} );
};


( function() {
	var input = document.createElement( "input" ),
		select = document.createElement( "select" ),
		opt = select.appendChild( document.createElement( "option" ) );

	input.type = "checkbox";

	// Amaç: Support: Android <=4.3 only.
	// Amaç: Default value for a checkbox should be "on".
	support.checkOn = input.value !== "";

	// Amaç: Support: IE <=11 only.
	// Amaç: Must access selectedIndex to make default options select.
	support.optSelected = opt.selected;

	// Amaç: Support: IE <=11 only.
	// Amaç: An input loses its value after becoming a radio.
	input = document.createElement( "input" );
	input.value = "t";
	input.type = "radio";
	support.radioValue = input.value === "t";
} )();


var boolHook,
	attrHandle = jQuery.expr.attrHandle;

jQuery.fn.extend( {
	attr: function( name, value ) {
		return access( this, jQuery.attr, name, value, arguments.length > 1 );
	},

	removeAttr: function( name ) {
		return this.each( function() {
			jQuery.removeAttr( this, name );
		} );
	}
} );

jQuery.extend( {
	attr: function( elem, name, value ) {
		var ret, hooks,
			nType = elem.nodeType;

		// Amaç: Don't get/set attributes on text, comment and attribute nodes.
		if ( nType === 3 || nType === 8 || nType === 2 ) {
			return;
		}

		// Amaç: Fallback to prop when attributes are not supported.
		if ( typeof elem.getAttribute === "undefined" ) {
			return jQuery.prop( elem, name, value );
		}

		// Amaç: Attribute hooks are determined by the lowercase version.
		// Amaç: Grab necessary hook if one is defined.
		if ( nType !== 1 || !jQuery.isXMLDoc( elem ) ) {
			hooks = jQuery.attrHooks[ name.toLowerCase() ] ||
				( jQuery.expr.match.bool.test( name ) ? boolHook : undefined );
		}

		if ( value !== undefined ) {
			if ( value === null ) {
				jQuery.removeAttr( elem, name );
				return;
			}

			if ( hooks && "set" in hooks &&
				( ret = hooks.set( elem, value, name ) ) !== undefined ) {
				return ret;
			}

			elem.setAttribute( name, value + "" );
			return value;
		}

		if ( hooks && "get" in hooks && ( ret = hooks.get( elem, name ) ) !== null ) {
			return ret;
		}

		ret = jQuery.find.attr( elem, name );

		// Amaç: Non-existent attributes return null, we normalize to undefined.
		return ret == null ? undefined : ret;
	},

	attrHooks: {
		type: {
			set: function( elem, value ) {
				if ( !support.radioValue && value === "radio" &&
					nodeName( elem, "input" ) ) {
					var val = elem.value;
					elem.setAttribute( "type", value );
					if ( val ) {
						elem.value = val;
					}
					return value;
				}
			}
		}
	},

	removeAttr: function( elem, value ) {
		var name,
			i = 0,

			// Amaç: Attribute names can contain non-HTML whitespace characters.
			// Amaç: Https://html.spec.whatwg.org/multipage/syntax.html#attributes-2.
			attrNames = value && value.match( rnothtmlwhite );

		if ( attrNames && elem.nodeType === 1 ) {
			while ( ( name = attrNames[ i++ ] ) ) {
				elem.removeAttribute( name );
			}
		}
	}
} );

// Amaç: Hooks for boolean attributes.
boolHook = {
	set: function( elem, value, name ) {
		if ( value === false ) {

			// Amaç: Remove boolean attributes when set to false.
			jQuery.removeAttr( elem, name );
		} else {
			elem.setAttribute( name, name );
		}
		return name;
	}
};

jQuery.each( jQuery.expr.match.bool.source.match( /\w+/g ), function( _i, name ) {
	var getter = attrHandle[ name ] || jQuery.find.attr;

	attrHandle[ name ] = function( elem, name, isXML ) {
		var ret, handle,
			lowercaseName = name.toLowerCase();

		if ( !isXML ) {

			// Amaç: Avoid an infinite loop by temporarily removing this function from the getter.
			handle = attrHandle[ lowercaseName ];
			attrHandle[ lowercaseName ] = ret;
			ret = getter( elem, name, isXML ) != null ?
				lowercaseName :
				null;
			attrHandle[ lowercaseName ] = handle;
		}
		return ret;
	};
} );




var rfocusable = /^(?:input|select|textarea|button)$/i,
	rclickable = /^(?:a|area)$/i;

jQuery.fn.extend( {
	prop: function( name, value ) {
		return access( this, jQuery.prop, name, value, arguments.length > 1 );
	},

	removeProp: function( name ) {
		return this.each( function() {
			delete this[ jQuery.propFix[ name ] || name ];
		} );
	}
} );

jQuery.extend( {
	prop: function( elem, name, value ) {
		var ret, hooks,
			nType = elem.nodeType;

		// Amaç: Don't get/set properties on text, comment and attribute nodes.
		if ( nType === 3 || nType === 8 || nType === 2 ) {
			return;
		}

		if ( nType !== 1 || !jQuery.isXMLDoc( elem ) ) {

			// Amaç: Fix name and attach hooks.
			name = jQuery.propFix[ name ] || name;
			hooks = jQuery.propHooks[ name ];
		}

		if ( value !== undefined ) {
			if ( hooks && "set" in hooks &&
				( ret = hooks.set( elem, value, name ) ) !== undefined ) {
				return ret;
			}

			return ( elem[ name ] = value );
		}

		if ( hooks && "get" in hooks && ( ret = hooks.get( elem, name ) ) !== null ) {
			return ret;
		}

		return elem[ name ];
	},

	propHooks: {
		tabIndex: {
			get: function( elem ) {

				// Amaç: Support: IE <=9 - 11 only.
				// Amaç: Elem.tabIndex doesn't always return the.
				// Amaç: Correct value when it hasn't been explicitly set.
				// Amaç: Https://web.archive.org/web/20141116233347/http://fluidproject.org/blog/2008/01/09/getting-setting-and-removing-tabindex-values-with-javascript/.
				// Amaç: Use proper attribute retrieval(#12072).
				var tabindex = jQuery.find.attr( elem, "tabindex" );

				if ( tabindex ) {
					return parseInt( tabindex, 10 );
				}

				if (
					rfocusable.test( elem.nodeName ) ||
					rclickable.test( elem.nodeName ) &&
					elem.href
				) {
					return 0;
				}

				return -1;
			}
		}
	},

	propFix: {
		"for": "htmlFor",
		"class": "className"
	}
} );

// Amaç: Support: IE <=11 only.
// Amaç: Accessing the selectedIndex property.
// Amaç: Forces the browser to respect setting selected.
// Amaç: On the option.
// Amaç: The getter ensures a default option is selected.
// Amaç: When in an optgroup.
// Amaç: Eslint rule "no-unused-expressions" is disabled for this code.
// Amaç: Since it considers such accessions noop.
if ( !support.optSelected ) {
	jQuery.propHooks.selected = {
		get: function( elem ) {

			/* Amaç: Eslint no-unused-expressions: "off". */

			var parent = elem.parentNode;
			if ( parent && parent.parentNode ) {
				parent.parentNode.selectedIndex;
			}
			return null;
		},
		set: function( elem ) {

			/* Amaç: Eslint no-unused-expressions: "off". */

			var parent = elem.parentNode;
			if ( parent ) {
				parent.selectedIndex;

				if ( parent.parentNode ) {
					parent.parentNode.selectedIndex;
				}
			}
		}
	};
}

jQuery.each( [
	"tabIndex",
	"readOnly",
	"maxLength",
	"cellSpacing",
	"cellPadding",
	"rowSpan",
	"colSpan",
	"useMap",
	"frameBorder",
	"contentEditable"
], function() {
	jQuery.propFix[ this.toLowerCase() ] = this;
} );




	// Amaç: Strip and collapse whitespace according to HTML spec.
	// Amaç: Https://infra.spec.whatwg.org/#strip-and-collapse-ascii-whitespace.
	function stripAndCollapse( value ) {
		var tokens = value.match( rnothtmlwhite ) || [];
		return tokens.join( " " );
	}


function getClass( elem ) {
	return elem.getAttribute && elem.getAttribute( "class" ) || "";
}

function classesToArray( value ) {
	if ( Array.isArray( value ) ) {
		return value;
	}
	if ( typeof value === "string" ) {
		return value.match( rnothtmlwhite ) || [];
	}
	return [];
}

jQuery.fn.extend( {
	addClass: function( value ) {
		var classes, elem, cur, curValue, clazz, j, finalValue,
			i = 0;

		if ( isFunction( value ) ) {
			return this.each( function( j ) {
				jQuery( this ).addClass( value.call( this, j, getClass( this ) ) );
			} );
		}

		classes = classesToArray( value );

		if ( classes.length ) {
			while ( ( elem = this[ i++ ] ) ) {
				curValue = getClass( elem );
				cur = elem.nodeType === 1 && ( " " + stripAndCollapse( curValue ) + " " );

				if ( cur ) {
					j = 0;
					while ( ( clazz = classes[ j++ ] ) ) {
						if ( cur.indexOf( " " + clazz + " " ) < 0 ) {
							cur += clazz + " ";
						}
					}

					// Amaç: Only assign if different to avoid unneeded rendering.
					finalValue = stripAndCollapse( cur );
					if ( curValue !== finalValue ) {
						elem.setAttribute( "class", finalValue );
					}
				}
			}
		}

		return this;
	},

	removeClass: function( value ) {
		var classes, elem, cur, curValue, clazz, j, finalValue,
			i = 0;

		if ( isFunction( value ) ) {
			return this.each( function( j ) {
				jQuery( this ).removeClass( value.call( this, j, getClass( this ) ) );
			} );
		}

		if ( !arguments.length ) {
			return this.attr( "class", "" );
		}

		classes = classesToArray( value );

		if ( classes.length ) {
			while ( ( elem = this[ i++ ] ) ) {
				curValue = getClass( elem );

				// Amaç: This expression is here for better compressibility (see addClass).
				cur = elem.nodeType === 1 && ( " " + stripAndCollapse( curValue ) + " " );

				if ( cur ) {
					j = 0;
					while ( ( clazz = classes[ j++ ] ) ) {

						// Amaç: Remove *all* instances.
						while ( cur.indexOf( " " + clazz + " " ) > -1 ) {
							cur = cur.replace( " " + clazz + " ", " " );
						}
					}

					// Amaç: Only assign if different to avoid unneeded rendering.
					finalValue = stripAndCollapse( cur );
					if ( curValue !== finalValue ) {
						elem.setAttribute( "class", finalValue );
					}
				}
			}
		}

		return this;
	},

	toggleClass: function( value, stateVal ) {
		var type = typeof value,
			isValidValue = type === "string" || Array.isArray( value );

		if ( typeof stateVal === "boolean" && isValidValue ) {
			return stateVal ? this.addClass( value ) : this.removeClass( value );
		}

		if ( isFunction( value ) ) {
			return this.each( function( i ) {
				jQuery( this ).toggleClass(
					value.call( this, i, getClass( this ), stateVal ),
					stateVal
				);
			} );
		}

		return this.each( function() {
			var className, i, self, classNames;

			if ( isValidValue ) {

				// Amaç: Toggle individual class names.
				i = 0;
				self = jQuery( this );
				classNames = classesToArray( value );

				while ( ( className = classNames[ i++ ] ) ) {

					// Amaç: Check each className given, space separated list.
					if ( self.hasClass( className ) ) {
						self.removeClass( className );
					} else {
						self.addClass( className );
					}
				}

			// Amaç: Toggle whole class name.
			} else if ( value === undefined || type === "boolean" ) {
				className = getClass( this );
				if ( className ) {

					// Amaç: Store className if set.
					dataPriv.set( this, "__className__", className );
				}

				// Amaç: If the element has a class name or if we're passed `false`,.
				// Amaç: Then remove the whole classname (if there was one, the above saved it).
				// Amaç: Otherwise bring back whatever was previously saved (if anything),.
				// Amaç: Falling back to the empty string if nothing was stored.
				if ( this.setAttribute ) {
					this.setAttribute( "class",
						className || value === false ?
							"" :
							dataPriv.get( this, "__className__" ) || ""
					);
				}
			}
		} );
	},

	hasClass: function( selector ) {
		var className, elem,
			i = 0;

		className = " " + selector + " ";
		while ( ( elem = this[ i++ ] ) ) {
			if ( elem.nodeType === 1 &&
				( " " + stripAndCollapse( getClass( elem ) ) + " " ).indexOf( className ) > -1 ) {
				return true;
			}
		}

		return false;
	}
} );




var rreturn = /\r/g;

jQuery.fn.extend( {
	val: function( value ) {
		var hooks, ret, valueIsFunction,
			elem = this[ 0 ];

		if ( !arguments.length ) {
			if ( elem ) {
				hooks = jQuery.valHooks[ elem.type ] ||
					jQuery.valHooks[ elem.nodeName.toLowerCase() ];

				if ( hooks &&
					"get" in hooks &&
					( ret = hooks.get( elem, "value" ) ) !== undefined
				) {
					return ret;
				}

				ret = elem.value;

				// Amaç: Handle most common string cases.
				if ( typeof ret === "string" ) {
					return ret.replace( rreturn, "" );
				}

				// Amaç: Handle cases where value is null/undef or number.
				return ret == null ? "" : ret;
			}

			return;
		}

		valueIsFunction = isFunction( value );

		return this.each( function( i ) {
			var val;

			if ( this.nodeType !== 1 ) {
				return;
			}

			if ( valueIsFunction ) {
				val = value.call( this, i, jQuery( this ).val() );
			} else {
				val = value;
			}

			// Amaç: Treat null/undefined as ""; convert numbers to string.
			if ( val == null ) {
				val = "";

			} else if ( typeof val === "number" ) {
				val += "";

			} else if ( Array.isArray( val ) ) {
				val = jQuery.map( val, function( value ) {
					return value == null ? "" : value + "";
				} );
			}

			hooks = jQuery.valHooks[ this.type ] || jQuery.valHooks[ this.nodeName.toLowerCase() ];

			// Amaç: If set returns undefined, fall back to normal setting.
			if ( !hooks || !( "set" in hooks ) || hooks.set( this, val, "value" ) === undefined ) {
				this.value = val;
			}
		} );
	}
} );

jQuery.extend( {
	valHooks: {
		option: {
			get: function( elem ) {

				var val = jQuery.find.attr( elem, "value" );
				return val != null ?
					val :

					// Amaç: Support: IE <=10 - 11 only.
					// Merkezi hata yakalama ve uygun yanıt üretimi yapıyorum.
					// Amaç: Strip and collapse whitespace.
					// Amaç: Https://html.spec.whatwg.org/#strip-and-collapse-whitespace.
					stripAndCollapse( jQuery.text( elem ) );
			}
		},
		select: {
			get: function( elem ) {
				var value, option, i,
					options = elem.options,
					index = elem.selectedIndex,
					one = elem.type === "select-one",
					values = one ? null : [],
					max = one ? index + 1 : options.length;

				if ( index < 0 ) {
					i = max;

				} else {
					i = one ? index : 0;
				}

				// Amaç: Loop through all the selected options.
				for ( ; i < max; i++ ) {
					option = options[ i ];

					// Amaç: Support: IE <=9 only.
					// Amaç: IE8-9 doesn't update selected after form reset (#2551).
					if ( ( option.selected || i === index ) &&

							// Amaç: Don't return options that are disabled or in a disabled optgroup.
							!option.disabled &&
							( !option.parentNode.disabled ||
								!nodeName( option.parentNode, "optgroup" ) ) ) {

						// Amaç: Get the specific value for the option.
						value = jQuery( option ).val();

						// Amaç: We don't need an array for one selects.
						if ( one ) {
							return value;
						}

						// Amaç: Multi-Selects return an array.
						values.push( value );
					}
				}

				return values;
			},

			set: function( elem, value ) {
				var optionSet, option,
					options = elem.options,
					values = jQuery.makeArray( value ),
					i = options.length;

				while ( i-- ) {
					option = options[ i ];

					/* Amaç: Eslint-disable no-cond-assign. */

					if ( option.selected =
						jQuery.inArray( jQuery.valHooks.option.get( option ), values ) > -1
					) {
						optionSet = true;
					}

					/* Amaç: Eslint-enable no-cond-assign. */
				}

				// Amaç: Force browsers to behave consistently when non-matching value is set.
				if ( !optionSet ) {
					elem.selectedIndex = -1;
				}
				return values;
			}
		}
	}
} );

// Amaç: Radios and checkboxes getter/setter.
jQuery.each( [ "radio", "checkbox" ], function() {
	jQuery.valHooks[ this ] = {
		set: function( elem, value ) {
			if ( Array.isArray( value ) ) {
				return ( elem.checked = jQuery.inArray( jQuery( elem ).val(), value ) > -1 );
			}
		}
	};
	if ( !support.checkOn ) {
		jQuery.valHooks[ this ].get = function( elem ) {
			return elem.getAttribute( "value" ) === null ? "on" : elem.value;
		};
	}
} );




// Amaç: Return jQuery for attributes-only inclusion.


support.focusin = "onfocusin" in window;


var rfocusMorph = /^(?:focusinfocus|focusoutblur)$/,
	stopPropagationCallback = function( e ) {
		e.stopPropagation();
	};

jQuery.extend( jQuery.event, {

	trigger: function( event, data, elem, onlyHandlers ) {

		var i, cur, tmp, bubbleType, ontype, handle, special, lastElement,
			eventPath = [ elem || document ],
			type = hasOwn.call( event, "type" ) ? event.type : event,
			namespaces = hasOwn.call( event, "namespace" ) ? event.namespace.split( "." ) : [];

		cur = lastElement = tmp = elem = elem || document;

		// Amaç: Don't do events on text and comment nodes.
		if ( elem.nodeType === 3 || elem.nodeType === 8 ) {
			return;
		}

		// Amaç: Focus/blur morphs to focusin/out; ensure we're not firing them right now.
		if ( rfocusMorph.test( type + jQuery.event.triggered ) ) {
			return;
		}

		if ( type.indexOf( "." ) > -1 ) {

			// Amaç: Namespaced trigger; create a regexp to match event type in handle().
			namespaces = type.split( "." );
			type = namespaces.shift();
			namespaces.sort();
		}
		ontype = type.indexOf( ":" ) < 0 && "on" + type;

		// Amaç: Caller can pass in a jQuery.Event object, Object, or just an event type string.
		event = event[ jQuery.expando ] ?
			event :
			new jQuery.Event( type, typeof event === "object" && event );

		// İlgili isteği işleyen handler/bileşeni devreye alıyorum.
		event.isTrigger = onlyHandlers ? 2 : 3;
		event.namespace = namespaces.join( "." );
		event.rnamespace = event.namespace ?
			new RegExp( "(^|\\.)" + namespaces.join( "\\.(?:.*\\.|)" ) + "(\\.|$)" ) :
			null;

		// Amaç: Clean up the event in case it is being reused.
		event.result = undefined;
		if ( !event.target ) {
			event.target = elem;
		}

		// İlgili isteği işleyen handler/bileşeni devreye alıyorum.
		data = data == null ?
			[ event ] :
			jQuery.makeArray( data, [ event ] );

		// Amaç: Allow special events to draw outside the lines.
		special = jQuery.event.special[ type ] || {};
		if ( !onlyHandlers && special.trigger && special.trigger.apply( elem, data ) === false ) {
			return;
		}

		// Amaç: Determine event propagation path in advance, per W3C events spec (#9951).
		// Amaç: Bubble up to document, then to window; watch for a global ownerDocument var (#9724).
		if ( !onlyHandlers && !special.noBubble && !isWindow( elem ) ) {

			bubbleType = special.delegateType || type;
			if ( !rfocusMorph.test( bubbleType + type ) ) {
				cur = cur.parentNode;
			}
			for ( ; cur; cur = cur.parentNode ) {
				eventPath.push( cur );
				tmp = cur;
			}

			// Amaç: Only add window if we got to document (e.g., not plain obj or detached DOM).
			if ( tmp === ( elem.ownerDocument || document ) ) {
				eventPath.push( tmp.defaultView || tmp.parentWindow || window );
			}
		}

		// İlgili isteği işleyen handler/bileşeni devreye alıyorum.
		i = 0;
		while ( ( cur = eventPath[ i++ ] ) && !event.isPropagationStopped() ) {
			lastElement = cur;
			event.type = i > 1 ?
				bubbleType :
				special.bindType || type;

			// İlgili isteği işleyen handler/bileşeni devreye alıyorum.
			handle = ( dataPriv.get( cur, "events" ) || Object.create( null ) )[ event.type ] &&
				dataPriv.get( cur, "handle" );
			if ( handle ) {
				handle.apply( cur, data );
			}

			// İlgili isteği işleyen handler/bileşeni devreye alıyorum.
			handle = ontype && cur[ ontype ];
			if ( handle && handle.apply && acceptData( cur ) ) {
				event.result = handle.apply( cur, data );
				if ( event.result === false ) {
					event.preventDefault();
				}
			}
		}
		event.type = type;

		// Amaç: If nobody prevented the default action, do it now.
		if ( !onlyHandlers && !event.isDefaultPrevented() ) {

			if ( ( !special._default ||
				special._default.apply( eventPath.pop(), data ) === false ) &&
				acceptData( elem ) ) {

				// Amaç: Call a native DOM method on the target with the same name as the event.
				// Amaç: Don't do default actions on window, that's where global variables be (#6170).
				if ( ontype && isFunction( elem[ type ] ) && !isWindow( elem ) ) {

					// Amaç: Don't re-trigger an onFOO event when we call its FOO() method.
					tmp = elem[ ontype ];

					if ( tmp ) {
						elem[ ontype ] = null;
					}

					// Amaç: Prevent re-triggering of the same event, since we already bubbled it above.
					jQuery.event.triggered = type;

					if ( event.isPropagationStopped() ) {
						lastElement.addEventListener( type, stopPropagationCallback );
					}

					elem[ type ]();

					if ( event.isPropagationStopped() ) {
						lastElement.removeEventListener( type, stopPropagationCallback );
					}

					jQuery.event.triggered = undefined;

					if ( tmp ) {
						elem[ ontype ] = tmp;
					}
				}
			}
		}

		return event.result;
	},

	// Amaç: Piggyback on a donor event to simulate a different one.
	// Amaç: Used only for `focus(in | out)` events.
	simulate: function( type, elem, event ) {
		var e = jQuery.extend(
			new jQuery.Event(),
			event,
			{
				type: type,
				isSimulated: true
			}
		);

		jQuery.event.trigger( e, null, elem );
	}

} );

jQuery.fn.extend( {

	trigger: function( type, data ) {
		return this.each( function() {
			jQuery.event.trigger( type, data, this );
		} );
	},
	triggerHandler: function( type, data ) {
		var elem = this[ 0 ];
		if ( elem ) {
			return jQuery.event.trigger( type, data, elem, true );
		}
	}
} );


// Amaç: Support: Firefox <=44.
// Amaç: Firefox doesn't have focus(in | out) events.
// Amaç: Related ticket - https://bugzilla.mozilla.org/show_bug.cgi?id=687787.
// Amaç: // Support: Chrome <=48 - 49, Safari <=9.0 - 9.1.
// Amaç: Focus(in | out) events fire after focus & blur events,.
// Amaç: Which is spec violation - http://www.w3.org/TR/DOM-Level-3-Events/#events-focusevent-event-order.
// Amaç: Related ticket - https://bugs.chromium.org/p/chromium/issues/detail?id=449857.
if ( !support.focusin ) {
	jQuery.each( { focus: "focusin", blur: "focusout" }, function( orig, fix ) {

		// İlgili isteği işleyen handler/bileşeni devreye alıyorum.
		var handler = function( event ) {
			jQuery.event.simulate( fix, event.target, jQuery.event.fix( event ) );
		};

		jQuery.event.special[ fix ] = {
			setup: function() {

				// Amaç: Handle: regular nodes (via `this.ownerDocument`), window.
				// Amaç: (via `this.document`) & document (via `this`).
				var doc = this.ownerDocument || this.document || this,
					attaches = dataPriv.access( doc, fix );

				if ( !attaches ) {
					doc.addEventListener( orig, handler, true );
				}
				dataPriv.access( doc, fix, ( attaches || 0 ) + 1 );
			},
			teardown: function() {
				var doc = this.ownerDocument || this.document || this,
					attaches = dataPriv.access( doc, fix ) - 1;

				if ( !attaches ) {
					doc.removeEventListener( orig, handler, true );
					dataPriv.remove( doc, fix );

				} else {
					dataPriv.access( doc, fix, attaches );
				}
			}
		};
	} );
}
var location = window.location;

var nonce = { guid: Date.now() };

var rquery = ( /\?/ );



// Amaç: Cross-browser xml parsing.
jQuery.parseXML = function( data ) {
	var xml, parserErrorElem;
	if ( !data || typeof data !== "string" ) {
		return null;
	}

	// Amaç: Support: IE 9 - 11 only.
	// Amaç: IE throws on parseFromString with invalid input.
	try {
		xml = ( new window.DOMParser() ).parseFromString( data, "text/xml" );
	} catch ( e ) {}

	parserErrorElem = xml && xml.getElementsByTagName( "parsererror" )[ 0 ];
	if ( !xml || parserErrorElem ) {
		jQuery.error( "Invalid XML: " + (
			parserErrorElem ?
				jQuery.map( parserErrorElem.childNodes, function( el ) {
					return el.textContent;
				} ).join( "\n" ) :
				data
		) );
	}
	return xml;
};


var
	rbracket = /\[\]$/,
	rCRLF = /\r?\n/g,
	rsubmitterTypes = /^(?:submit|button|image|reset|file)$/i,
	rsubmittable = /^(?:input|select|textarea|keygen)/i;

function buildParams( prefix, obj, traditional, add ) {
	var name;

	if ( Array.isArray( obj ) ) {

		// Amaç: Serialize array item.
		jQuery.each( obj, function( i, v ) {
			if ( traditional || rbracket.test( prefix ) ) {

				// Amaç: Treat each array item as a scalar.
				add( prefix, v );

			} else {

				// Amaç: Item is non-scalar (array or object), encode its numeric index.
				buildParams(
					prefix + "[" + ( typeof v === "object" && v != null ? i : "" ) + "]",
					v,
					traditional,
					add
				);
			}
		} );

	} else if ( !traditional && toType( obj ) === "object" ) {

		// Amaç: Serialize object item.
		for ( name in obj ) {
			buildParams( prefix + "[" + name + "]", obj[ name ], traditional, add );
		}

	} else {

		// Amaç: Serialize scalar item.
		add( prefix, obj );
	}
}

// Amaç: Serialize an array of form elements or a set of.
// Amaç: Key/values into a query string.
jQuery.param = function( a, traditional ) {
	var prefix,
		s = [],
		add = function( key, valueOrFunction ) {

			// Amaç: If value is a function, invoke it and use its return value.
			var value = isFunction( valueOrFunction ) ?
				valueOrFunction() :
				valueOrFunction;

			s[ s.length ] = encodeURIComponent( key ) + "=" +
				encodeURIComponent( value == null ? "" : value );
		};

	if ( a == null ) {
		return "";
	}

	// Amaç: If an array was passed in, assume that it is an array of form elements.
	if ( Array.isArray( a ) || ( a.jquery && !jQuery.isPlainObject( a ) ) ) {

		// Amaç: Serialize the form elements.
		jQuery.each( a, function() {
			add( this.name, this.value );
		} );

	} else {

		// Amaç: If traditional, encode the "old" way (the way 1.3.2 or older.
		// Amaç: Did it), otherwise encode params recursively.
		for ( prefix in a ) {
			buildParams( prefix, a[ prefix ], traditional, add );
		}
	}

	// Amaç: Return the resulting serialization.
	return s.join( "&" );
};

jQuery.fn.extend( {
	serialize: function() {
		return jQuery.param( this.serializeArray() );
	},
	serializeArray: function() {
		return this.map( function() {

			// Amaç: Can add propHook for "elements" to filter or add form elements.
			var elements = jQuery.prop( this, "elements" );
			return elements ? jQuery.makeArray( elements ) : this;
		} ).filter( function() {
			var type = this.type;

			// Amaç: Use .is( ":disabled" ) so that fieldset[disabled] works.
			return this.name && !jQuery( this ).is( ":disabled" ) &&
				rsubmittable.test( this.nodeName ) && !rsubmitterTypes.test( type ) &&
				( this.checked || !rcheckableType.test( type ) );
		} ).map( function( _i, elem ) {
			var val = jQuery( this ).val();

			if ( val == null ) {
				return null;
			}

			if ( Array.isArray( val ) ) {
				return jQuery.map( val, function( val ) {
					return { name: elem.name, value: val.replace( rCRLF, "\r\n" ) };
				} );
			}

			return { name: elem.name, value: val.replace( rCRLF, "\r\n" ) };
		} ).get();
	}
} );


var
	r20 = /%20/g,
	rhash = /#.*$/,
	rantiCache = /([?&])_=[^&]*/,
	rheaders = /^(.*?):[ \t]*([^\r\n]*)$/mg,

	// Amaç: #7653, #8125, #8152: local protocol detection.
	rlocalProtocol = /^(?:about|app|app-storage|.+-extension|file|res|widget):$/,
	rnoContent = /^(?:GET|HEAD)$/,
	rprotocol = /^\/\// Amaç: ,.

	/* Amaç: Prefilters * 1) They are useful to introduce custom dataTypes (see ajax/jsonp.js for an example) * 2) These are called: * - BEFORE asking for a transport * - AFTER param serialization (s.data is a string if s.processData is true) * 3) key is the dataType * 4) the catchall symbol "*" can be used * 5) execution will start with transport dataType and THEN continue down to "*" if needed. */
	prefilters = {},

	/* Amaç: Transports bindings * 1) key is the dataType * 2) the catchall symbol "*" can be used * 3) selection will start with transport dataType and THEN go to "*" if needed. */
	transports = {},

	// Amaç: Avoid comment-prolog char sequence (#10098); must appease lint and evade compression.
	allTypes = "*/".concat( "*" ),

	// Amaç: Anchor tag for parsing the document origin.
	originAnchor = document.createElement( "a" );

originAnchor.href = location.href;

// Amaç: Base "constructor" for jQuery.ajaxPrefilter and jQuery.ajaxTransport.
function addToPrefiltersOrTransports( structure ) {

	// Amaç: DataTypeExpression is optional and defaults to "*".
	return function( dataTypeExpression, func ) {

		if ( typeof dataTypeExpression !== "string" ) {
			func = dataTypeExpression;
			dataTypeExpression = "*";
		}

		var dataType,
			i = 0,
			dataTypes = dataTypeExpression.toLowerCase().match( rnothtmlwhite ) || [];

		if ( isFunction( func ) ) {

			// Amaç: For each dataType in the dataTypeExpression.
			while ( ( dataType = dataTypes[ i++ ] ) ) {

				// Amaç: Prepend if requested.
				if ( dataType[ 0 ] === "+" ) {
					dataType = dataType.slice( 1 ) || "*";
					( structure[ dataType ] = structure[ dataType ] || [] ).unshift( func );

				// Amaç: Otherwise append.
				} else {
					( structure[ dataType ] = structure[ dataType ] || [] ).push( func );
				}
			}
		}
	};
}

// Amaç: Base inspection function for prefilters and transports.
function inspectPrefiltersOrTransports( structure, options, originalOptions, jqXHR ) {

	var inspected = {},
		seekingTransport = ( structure === transports );

	function inspect( dataType ) {
		var selected;
		inspected[ dataType ] = true;
		jQuery.each( structure[ dataType ] || [], function( _, prefilterOrFactory ) {
			var dataTypeOrTransport = prefilterOrFactory( options, originalOptions, jqXHR );
			if ( typeof dataTypeOrTransport === "string" &&
				!seekingTransport && !inspected[ dataTypeOrTransport ] ) {

				options.dataTypes.unshift( dataTypeOrTransport );
				inspect( dataTypeOrTransport );
				return false;
			} else if ( seekingTransport ) {
				return !( selected = dataTypeOrTransport );
			}
		} );
		return selected;
	}

	return inspect( options.dataTypes[ 0 ] ) || !inspected[ "*" ] && inspect( "*" );
}

// Amaç: A special extend for ajax options.
// Amaç: That takes "flat" options (not to be deep extended).
// Amaç: Fixes #9887.
function ajaxExtend( target, src ) {
	var key, deep,
		flatOptions = jQuery.ajaxSettings.flatOptions || {};

	for ( key in src ) {
		if ( src[ key ] !== undefined ) {
			( flatOptions[ key ] ? target : ( deep || ( deep = {} ) ) )[ key ] = src[ key ];
		}
	}
	if ( deep ) {
		jQuery.extend( true, target, deep );
	}

	return target;
}

/* Amaç: Handles responses to an ajax request: * - finds the right dataType (mediates between content-type and expected dataType) * - returns the corresponding response. */
function ajaxHandleResponses( s, jqXHR, responses ) {

	var ct, type, finalDataType, firstDataType,
		contents = s.contents,
		dataTypes = s.dataTypes;

	// Amaç: Remove auto dataType and get content-type in the process.
	while ( dataTypes[ 0 ] === "*" ) {
		dataTypes.shift();
		if ( ct === undefined ) {
			ct = s.mimeType || jqXHR.getResponseHeader( "Content-Type" );
		}
	}

	// Amaç: Check if we're dealing with a known content-type.
	if ( ct ) {
		for ( type in contents ) {
			if ( contents[ type ] && contents[ type ].test( ct ) ) {
				dataTypes.unshift( type );
				break;
			}
		}
	}

	// Amaç: Check to see if we have a response for the expected dataType.
	if ( dataTypes[ 0 ] in responses ) {
		finalDataType = dataTypes[ 0 ];
	} else {

		// Amaç: Try convertible dataTypes.
		for ( type in responses ) {
			if ( !dataTypes[ 0 ] || s.converters[ type + " " + dataTypes[ 0 ] ] ) {
				finalDataType = type;
				break;
			}
			if ( !firstDataType ) {
				firstDataType = type;
			}
		}

		// Amaç: Or just use first one.
		finalDataType = finalDataType || firstDataType;
	}

	// Amaç: If we found a dataType.
	// Amaç: We add the dataType to the list if needed.
	// Amaç: And return the corresponding response.
	if ( finalDataType ) {
		if ( finalDataType !== dataTypes[ 0 ] ) {
			dataTypes.unshift( finalDataType );
		}
		return responses[ finalDataType ];
	}
}

/* Amaç: Chain conversions given the request and the original response * Also sets the responseXXX fields on the jqXHR instance. */
function ajaxConvert( s, response, jqXHR, isSuccess ) {
	var conv2, current, conv, tmp, prev,
		converters = {},

		// Amaç: Work with a copy of dataTypes in case we need to modify it for conversion.
		dataTypes = s.dataTypes.slice();

	// Amaç: Create converters map with lowercased keys.
	if ( dataTypes[ 1 ] ) {
		for ( conv in s.converters ) {
			converters[ conv.toLowerCase() ] = s.converters[ conv ];
		}
	}

	current = dataTypes.shift();

	// Amaç: Convert to each sequential dataType.
	while ( current ) {

		if ( s.responseFields[ current ] ) {
			jqXHR[ s.responseFields[ current ] ] = response;
		}

		// Amaç: Apply the dataFilter if provided.
		if ( !prev && isSuccess && s.dataFilter ) {
			response = s.dataFilter( response, s.dataType );
		}

		prev = current;
		current = dataTypes.shift();

		if ( current ) {

			// Amaç: There's only work to do if current dataType is non-auto.
			if ( current === "*" ) {

				current = prev;

			// Amaç: Convert response if prev dataType is non-auto and differs from current.
			} else if ( prev !== "*" && prev !== current ) {

				// Amaç: Seek a direct converter.
				conv = converters[ prev + " " + current ] || converters[ "* " + current ];

				// Amaç: If none found, seek a pair.
				if ( !conv ) {
					for ( conv2 in converters ) {

						// Amaç: If conv2 outputs current.
						tmp = conv2.split( " " );
						if ( tmp[ 1 ] === current ) {

							// Amaç: If prev can be converted to accepted input.
							conv = converters[ prev + " " + tmp[ 0 ] ] ||
								converters[ "* " + tmp[ 0 ] ];
							if ( conv ) {

								// Amaç: Condense equivalence converters.
								if ( conv === true ) {
									conv = converters[ conv2 ];

								// Amaç: Otherwise, insert the intermediate dataType.
								} else if ( converters[ conv2 ] !== true ) {
									current = tmp[ 0 ];
									dataTypes.unshift( tmp[ 1 ] );
								}
								break;
							}
						}
					}
				}

				// Amaç: Apply converter (if not an equivalence).
				if ( conv !== true ) {

					// Amaç: Unless errors are allowed to bubble, catch and return them.
					if ( conv && s.throws ) {
						response = conv( response );
					} else {
						try {
							response = conv( response );
						} catch ( e ) {
							return {
								state: "parsererror",
								error: conv ? e : "No conversion from " + prev + " to " + current
							};
						}
					}
				}
			}
		}
	}

	return { state: "success", data: response };
}

jQuery.extend( {

	// Amaç: Counter for holding the number of active queries.
	active: 0,

	// Okuma performansı için önbellekleme stratejisi uyguluyorum.
	lastModified: {},
	etag: {},

	ajaxSettings: {
		url: location.href,
		type: "GET",
		isLocal: rlocalProtocol.test( location.protocol ),
		global: true,
		processData: true,
		async: true,
		contentType: "application/x-www-form-urlencoded; charset=UTF-8",

		/* Okuma performansı için önbellekleme stratejisi uyguluyorum. */

		accepts: {
			"*": allTypes,
			text: "text/plain",
			html: "text/html",
			xml: "application/xml, text/xml",
			json: "application/json, text/javascript"
		},

		contents: {
			xml: /\bxml\b/,
			html: /\bhtml/,
			json: /\bjson\b/
		},

		responseFields: {
			xml: "responseXML",
			text: "responseText",
			json: "responseJSON"
		},

		// Amaç: Data converters.
		// Amaç: Keys separate source (or catchall "*") and destination types with a single space.
		converters: {

			// Amaç: Convert anything to text.
			"* text": String,

			// Amaç: Text to html (true = no transformation).
			"text html": true,

			// Amaç: Evaluate text as a json expression.
			"text json": JSON.parse,

			// Amaç: Parse text as xml.
			"text xml": jQuery.parseXML
		},

		// Amaç: For options that shouldn't be deep extended:.
		// Amaç: You can add your own custom options here if.
		// Amaç: And when you create one that shouldn't be.
		// Amaç: Deep extended (see ajaxExtend).
		flatOptions: {
			url: true,
			context: true
		}
	},

	// Amaç: Creates a full fledged settings object into target.
	// Amaç: With both ajaxSettings and settings fields.
	// Amaç: If target is omitted, writes into ajaxSettings.
	ajaxSetup: function( target, settings ) {
		return settings ?

			// Amaç: Building a settings object.
			ajaxExtend( ajaxExtend( target, jQuery.ajaxSettings ), settings ) :

			// Amaç: Extending ajaxSettings.
			ajaxExtend( jQuery.ajaxSettings, target );
	},

	ajaxPrefilter: addToPrefiltersOrTransports( prefilters ),
	ajaxTransport: addToPrefiltersOrTransports( transports ),

	// Amaç: Main method.
	ajax: function( url, options ) {

		// Amaç: If url is an object, simulate pre-1.5 signature.
		if ( typeof url === "object" ) {
			options = url;
			url = undefined;
		}

		// Amaç: Force options to be an object.
		options = options || {};

		var transport,

			// Okuma performansı için önbellekleme stratejisi uyguluyorum.
			cacheURL,

			// Amaç: Response headers.
			responseHeadersString,
			responseHeaders,

			// Amaç: Timeout handle.
			timeoutTimer,

			// Amaç: Url cleanup var.
			urlAnchor,

			// Amaç: Request state (becomes false upon send and true upon completion).
			completed,

			// Amaç: To know if global events are to be dispatched.
			fireGlobals,

			// Amaç: Loop variable.
			i,

			// Okuma performansı için önbellekleme stratejisi uyguluyorum.
			uncached,

			// Amaç: Create the final options object.
			s = jQuery.ajaxSetup( {}, options ),

			// Amaç: Callbacks context.
			callbackContext = s.context || s,

			// Amaç: Context for global events is callbackContext if it is a DOM node or jQuery collection.
			globalEventContext = s.context &&
				( callbackContext.nodeType || callbackContext.jquery ) ?
				jQuery( callbackContext ) :
				jQuery.event,

			// Amaç: Deferreds.
			deferred = jQuery.Deferred(),
			completeDeferred = jQuery.Callbacks( "once memory" ),

			// Amaç: Status-dependent callbacks.
			statusCode = s.statusCode || {},

			// Amaç: Headers (they are sent all at once).
			requestHeaders = {},
			requestHeadersNames = {},

			// Amaç: Default abort message.
			strAbort = "canceled",

			// Amaç: Fake xhr.
			jqXHR = {
				readyState: 0,

				// Amaç: Builds headers hashtable if needed.
				getResponseHeader: function( key ) {
					var match;
					if ( completed ) {
						if ( !responseHeaders ) {
							responseHeaders = {};
							while ( ( match = rheaders.exec( responseHeadersString ) ) ) {
								responseHeaders[ match[ 1 ].toLowerCase() + " " ] =
									( responseHeaders[ match[ 1 ].toLowerCase() + " " ] || [] )
										.concat( match[ 2 ] );
							}
						}
						match = responseHeaders[ key.toLowerCase() + " " ];
					}
					return match == null ? null : match.join( ", " );
				},

				// Amaç: Raw string.
				getAllResponseHeaders: function() {
					return completed ? responseHeadersString : null;
				},

				// Okuma performansı için önbellekleme stratejisi uyguluyorum.
				setRequestHeader: function( name, value ) {
					if ( completed == null ) {
						name = requestHeadersNames[ name.toLowerCase() ] =
							requestHeadersNames[ name.toLowerCase() ] || name;
						requestHeaders[ name ] = value;
					}
					return this;
				},

				// Amaç: Overrides response content-type header.
				overrideMimeType: function( type ) {
					if ( completed == null ) {
						s.mimeType = type;
					}
					return this;
				},

				// Amaç: Status-dependent callbacks.
				statusCode: function( map ) {
					var code;
					if ( map ) {
						if ( completed ) {

							// Amaç: Execute the appropriate callbacks.
							jqXHR.always( map[ jqXHR.status ] );
						} else {

							// Amaç: Lazy-add the new callbacks in a way that preserves old ones.
							for ( code in map ) {
								statusCode[ code ] = [ statusCode[ code ], map[ code ] ];
							}
						}
					}
					return this;
				},

				// Amaç: Cancel the request.
				abort: function( statusText ) {
					var finalText = statusText || strAbort;
					if ( transport ) {
						transport.abort( finalText );
					}
					done( 0, finalText );
					return this;
				}
			};

		// Amaç: Attach deferreds.
		deferred.promise( jqXHR );

		// Amaç: Add protocol if not provided (prefilters might expect it).
		// Amaç: Handle falsy url in the settings object (#10093: consistency with old signature).
		// Amaç: We also use the url parameter if available.
		s.url = ( ( url || s.url || location.href ) + "" )
			.replace( rprotocol, location.protocol + "// Amaç: " );.

		// Amaç: Alias method option to type as per ticket #12004.
		s.type = options.method || options.type || s.method || s.type;

		// Amaç: Extract dataTypes list.
		s.dataTypes = ( s.dataType || "*" ).toLowerCase().match( rnothtmlwhite ) || [ "" ];

		// Amaç: A cross-domain request is in order when the origin doesn't match the current origin.
		if ( s.crossDomain == null ) {
			urlAnchor = document.createElement( "a" );

			// Amaç: Support: IE <=8 - 11, Edge 12 - 15.
			// Merkezi hata yakalama ve uygun yanıt üretimi yapıyorum.
			// Amaç: E.g. http://example.com:80x/.
			try {
				urlAnchor.href = s.url;

				// Amaç: Support: IE <=8 - 11 only.
				// Amaç: Anchor's host property isn't correctly set when s.url is relative.
				urlAnchor.href = urlAnchor.href;
				s.crossDomain = originAnchor.protocol + "// Amaç: " + originAnchor.host !==.
					urlAnchor.protocol + "// Amaç: " + urlAnchor.host;.
			} catch ( e ) {

				// Amaç: If there is an error parsing the URL, assume it is crossDomain,.
				// Amaç: It can be rejected by the transport if it is invalid.
				s.crossDomain = true;
			}
		}

		// Amaç: Convert data if not already a string.
		if ( s.data && s.processData && typeof s.data !== "string" ) {
			s.data = jQuery.param( s.data, s.traditional );
		}

		// Amaç: Apply prefilters.
		inspectPrefiltersOrTransports( prefilters, s, options, jqXHR );

		// Amaç: If request was aborted inside a prefilter, stop there.
		if ( completed ) {
			return jqXHR;
		}

		// Amaç: We can fire global events as of now if asked to.
		// Amaç: Don't fire events if jQuery.event is undefined in an AMD-usage scenario (#15118).
		fireGlobals = jQuery.event && s.global;

		// Amaç: Watch for a new set of requests.
		if ( fireGlobals && jQuery.active++ === 0 ) {
			jQuery.event.trigger( "ajaxStart" );
		}

		// Amaç: Uppercase the type.
		s.type = s.type.toUpperCase();

		// Amaç: Determine if request has content.
		s.hasContent = !rnoContent.test( s.type );

		// Amaç: Save the URL in case we're toying with the If-Modified-Since.
		// Amaç: And/or If-None-Match header later on.
		// Amaç: Remove hash to simplify url manipulation.
		cacheURL = s.url.replace( rhash, "" );

		// Amaç: More options handling for requests with no content.
		if ( !s.hasContent ) {

			// Amaç: Remember the hash so we can put it back.
			uncached = s.url.slice( cacheURL.length );

			// Amaç: If data is available and should be processed, append data to url.
			if ( s.data && ( s.processData || typeof s.data === "string" ) ) {
				cacheURL += ( rquery.test( cacheURL ) ? "&" : "?" ) + s.data;

				// Amaç: #9682: remove data so that it's not used in an eventual retry.
				delete s.data;
			}

			// Okuma performansı için önbellekleme stratejisi uyguluyorum.
			if ( s.cache === false ) {
				cacheURL = cacheURL.replace( rantiCache, "$1" );
				uncached = ( rquery.test( cacheURL ) ? "&" : "?" ) + "_=" + ( nonce.guid++ ) +
					uncached;
			}

			// Okuma performansı için önbellekleme stratejisi uyguluyorum.
			s.url = cacheURL + uncached;

		// Amaç: Change '%20' to '+' if this is encoded form body content (gh-2658).
		} else if ( s.data && s.processData &&
			( s.contentType || "" ).indexOf( "application/x-www-form-urlencoded" ) === 0 ) {
			s.data = s.data.replace( r20, "+" );
		}

		// Amaç: Set the If-Modified-Since and/or If-None-Match header, if in ifModified mode.
		if ( s.ifModified ) {
			if ( jQuery.lastModified[ cacheURL ] ) {
				jqXHR.setRequestHeader( "If-Modified-Since", jQuery.lastModified[ cacheURL ] );
			}
			if ( jQuery.etag[ cacheURL ] ) {
				jqXHR.setRequestHeader( "If-None-Match", jQuery.etag[ cacheURL ] );
			}
		}

		// Amaç: Set the correct header, if data is being sent.
		if ( s.data && s.hasContent && s.contentType !== false || options.contentType ) {
			jqXHR.setRequestHeader( "Content-Type", s.contentType );
		}

		// Amaç: Set the Accepts header for the server, depending on the dataType.
		jqXHR.setRequestHeader(
			"Accept",
			s.dataTypes[ 0 ] && s.accepts[ s.dataTypes[ 0 ] ] ?
				s.accepts[ s.dataTypes[ 0 ] ] +
					( s.dataTypes[ 0 ] !== "*" ? ", " + allTypes + "; q=0.01" : "" ) :
				s.accepts[ "*" ]
		);

		// Amaç: Check for headers option.
		for ( i in s.headers ) {
			jqXHR.setRequestHeader( i, s.headers[ i ] );
		}

		// Amaç: Allow custom headers/mimetypes and early abort.
		if ( s.beforeSend &&
			( s.beforeSend.call( callbackContext, jqXHR, s ) === false || completed ) ) {

			// Amaç: Abort if not done already and return.
			return jqXHR.abort();
		}

		// Amaç: Aborting is no longer a cancellation.
		strAbort = "abort";

		// Amaç: Install callbacks on deferreds.
		completeDeferred.add( s.complete );
		jqXHR.done( s.success );
		jqXHR.fail( s.error );

		// Amaç: Get transport.
		transport = inspectPrefiltersOrTransports( transports, s, options, jqXHR );

		// Amaç: If no transport, we auto-abort.
		if ( !transport ) {
			done( -1, "No Transport" );
		} else {
			jqXHR.readyState = 1;

			// Amaç: Send global event.
			if ( fireGlobals ) {
				globalEventContext.trigger( "ajaxSend", [ jqXHR, s ] );
			}

			// Amaç: If request was aborted inside ajaxSend, stop there.
			if ( completed ) {
				return jqXHR;
			}

			// Amaç: Timeout.
			if ( s.async && s.timeout > 0 ) {
				timeoutTimer = window.setTimeout( function() {
					jqXHR.abort( "timeout" );
				}, s.timeout );
			}

			try {
				completed = false;
				transport.send( requestHeaders, done );
			} catch ( e ) {

				// Merkezi hata yakalama ve uygun yanıt üretimi yapıyorum.
				if ( completed ) {
					throw e;
				}

				// Amaç: Propagate others as results.
				done( -1, e );
			}
		}

		// Amaç: Callback for when everything is done.
		function done( status, nativeStatusText, responses, headers ) {
			var isSuccess, success, error, response, modified,
				statusText = nativeStatusText;

			// Amaç: Ignore repeat invocations.
			if ( completed ) {
				return;
			}

			completed = true;

			// Amaç: Clear timeout if it exists.
			if ( timeoutTimer ) {
				window.clearTimeout( timeoutTimer );
			}

			// Amaç: Dereference transport for early garbage collection.
			// Amaç: (no matter how long the jqXHR object will be used).
			transport = undefined;

			// Okuma performansı için önbellekleme stratejisi uyguluyorum.
			responseHeadersString = headers || "";

			// Amaç: Set readyState.
			jqXHR.readyState = status > 0 ? 4 : 0;

			// Amaç: Determine if successful.
			isSuccess = status >= 200 && status < 300 || status === 304;

			// Amaç: Get response data.
			if ( responses ) {
				response = ajaxHandleResponses( s, jqXHR, responses );
			}

			// Amaç: Use a noop converter for missing script but not if jsonp.
			if ( !isSuccess &&
				jQuery.inArray( "script", s.dataTypes ) > -1 &&
				jQuery.inArray( "json", s.dataTypes ) < 0 ) {
				s.converters[ "text script" ] = function() {};
			}

			// Amaç: Convert no matter what (that way responseXXX fields are always set).
			response = ajaxConvert( s, response, jqXHR, isSuccess );

			// Amaç: If successful, handle type chaining.
			if ( isSuccess ) {

				// Amaç: Set the If-Modified-Since and/or If-None-Match header, if in ifModified mode.
				if ( s.ifModified ) {
					modified = jqXHR.getResponseHeader( "Last-Modified" );
					if ( modified ) {
						jQuery.lastModified[ cacheURL ] = modified;
					}
					modified = jqXHR.getResponseHeader( "etag" );
					if ( modified ) {
						jQuery.etag[ cacheURL ] = modified;
					}
				}

				// Amaç: If no content.
				if ( status === 204 || s.type === "HEAD" ) {
					statusText = "nocontent";

				// Amaç: If not modified.
				} else if ( status === 304 ) {
					statusText = "notmodified";

				// Amaç: If we have data, let's convert it.
				} else {
					statusText = response.state;
					success = response.data;
					error = response.error;
					isSuccess = !error;
				}
			} else {

				// Amaç: Extract error from statusText and normalize for non-aborts.
				error = statusText;
				if ( status || !statusText ) {
					statusText = "error";
					if ( status < 0 ) {
						status = 0;
					}
				}
			}

			// Amaç: Set data for the fake xhr object.
			jqXHR.status = status;
			jqXHR.statusText = ( nativeStatusText || statusText ) + "";

			// Amaç: Success/Error.
			if ( isSuccess ) {
				deferred.resolveWith( callbackContext, [ success, statusText, jqXHR ] );
			} else {
				deferred.rejectWith( callbackContext, [ jqXHR, statusText, error ] );
			}

			// Amaç: Status-dependent callbacks.
			jqXHR.statusCode( statusCode );
			statusCode = undefined;

			if ( fireGlobals ) {
				globalEventContext.trigger( isSuccess ? "ajaxSuccess" : "ajaxError",
					[ jqXHR, s, isSuccess ? success : error ] );
			}

			// Amaç: Complete.
			completeDeferred.fireWith( callbackContext, [ jqXHR, statusText ] );

			if ( fireGlobals ) {
				globalEventContext.trigger( "ajaxComplete", [ jqXHR, s ] );

				// Amaç: Handle the global AJAX counter.
				if ( !( --jQuery.active ) ) {
					jQuery.event.trigger( "ajaxStop" );
				}
			}
		}

		return jqXHR;
	},

	getJSON: function( url, data, callback ) {
		return jQuery.get( url, data, callback, "json" );
	},

	getScript: function( url, callback ) {
		return jQuery.get( url, undefined, callback, "script" );
	}
} );

jQuery.each( [ "get", "post" ], function( _i, method ) {
	jQuery[ method ] = function( url, data, callback, type ) {

		// Amaç: Shift arguments if data argument was omitted.
		if ( isFunction( data ) ) {
			type = type || callback;
			callback = data;
			data = undefined;
		}

		// Amaç: The url can be an options object (which then must have .url).
		return jQuery.ajax( jQuery.extend( {
			url: url,
			type: method,
			dataType: type,
			data: data,
			success: callback
		}, jQuery.isPlainObject( url ) && url ) );
	};
} );

jQuery.ajaxPrefilter( function( s ) {
	var i;
	for ( i in s.headers ) {
		if ( i.toLowerCase() === "content-type" ) {
			s.contentType = s.headers[ i ] || "";
		}
	}
} );


jQuery._evalUrl = function( url, options, doc ) {
	return jQuery.ajax( {
		url: url,

		// Amaç: Make this explicit, since user can override this through ajaxSetup (#11264).
		type: "GET",
		dataType: "script",
		cache: true,
		async: false,
		global: false,

		// Amaç: Only evaluate the response if it is successful (gh-4126).
		// Amaç: DataFilter is not invoked for failure responses, so using it instead.
		// Amaç: Of the default converter is kludgy but it works.
		converters: {
			"text script": function() {}
		},
		dataFilter: function( response ) {
			jQuery.globalEval( response, options, doc );
		}
	} );
};


jQuery.fn.extend( {
	wrapAll: function( html ) {
		var wrap;

		if ( this[ 0 ] ) {
			if ( isFunction( html ) ) {
				html = html.call( this[ 0 ] );
			}

			// Amaç: The elements to wrap the target around.
			wrap = jQuery( html, this[ 0 ].ownerDocument ).eq( 0 ).clone( true );

			if ( this[ 0 ].parentNode ) {
				wrap.insertBefore( this[ 0 ] );
			}

			wrap.map( function() {
				var elem = this;

				while ( elem.firstElementChild ) {
					elem = elem.firstElementChild;
				}

				return elem;
			} ).append( this );
		}

		return this;
	},

	wrapInner: function( html ) {
		if ( isFunction( html ) ) {
			return this.each( function( i ) {
				jQuery( this ).wrapInner( html.call( this, i ) );
			} );
		}

		return this.each( function() {
			var self = jQuery( this ),
				contents = self.contents();

			if ( contents.length ) {
				contents.wrapAll( html );

			} else {
				self.append( html );
			}
		} );
	},

	wrap: function( html ) {
		var htmlIsFunction = isFunction( html );

		return this.each( function( i ) {
			jQuery( this ).wrapAll( htmlIsFunction ? html.call( this, i ) : html );
		} );
	},

	unwrap: function( selector ) {
		this.parent( selector ).not( "body" ).each( function() {
			jQuery( this ).replaceWith( this.childNodes );
		} );
		return this;
	}
} );


jQuery.expr.pseudos.hidden = function( elem ) {
	return !jQuery.expr.pseudos.visible( elem );
};
jQuery.expr.pseudos.visible = function( elem ) {
	return !!( elem.offsetWidth || elem.offsetHeight || elem.getClientRects().length );
};




jQuery.ajaxSettings.xhr = function() {
	try {
		return new window.XMLHttpRequest();
	} catch ( e ) {}
};

var xhrSuccessStatus = {

		// Amaç: File protocol always yields status code 0, assume 200.
		0: 200,

		// Amaç: Support: IE <=9 only.
		// Amaç: #1450: sometimes IE returns 1223 when it should be 204.
		1223: 204
	},
	xhrSupported = jQuery.ajaxSettings.xhr();

support.cors = !!xhrSupported && ( "withCredentials" in xhrSupported );
support.ajax = xhrSupported = !!xhrSupported;

jQuery.ajaxTransport( function( options ) {
	var callback, errorCallback;

	// Amaç: Cross domain only allowed if supported through XMLHttpRequest.
	if ( support.cors || xhrSupported && !options.crossDomain ) {
		return {
			send: function( headers, complete ) {
				var i,
					xhr = options.xhr();

				xhr.open(
					options.type,
					options.url,
					options.async,
					options.username,
					options.password
				);

				// Amaç: Apply custom fields if provided.
				if ( options.xhrFields ) {
					for ( i in options.xhrFields ) {
						xhr[ i ] = options.xhrFields[ i ];
					}
				}

				// Amaç: Override mime type if needed.
				if ( options.mimeType && xhr.overrideMimeType ) {
					xhr.overrideMimeType( options.mimeType );
				}

				// Amaç: X-Requested-With header.
				// Amaç: For cross-domain requests, seeing as conditions for a preflight are.
				// Amaç: Akin to a jigsaw puzzle, we simply never set it to be sure.
				// Amaç: (it can always be set on a per-request basis or even using ajaxSetup).
				// Amaç: For same-domain requests, won't change header if already provided.
				if ( !options.crossDomain && !headers[ "X-Requested-With" ] ) {
					headers[ "X-Requested-With" ] = "XMLHttpRequest";
				}

				// Amaç: Set headers.
				for ( i in headers ) {
					xhr.setRequestHeader( i, headers[ i ] );
				}

				// Amaç: Callback.
				callback = function( type ) {
					return function() {
						if ( callback ) {
							callback = errorCallback = xhr.onload =
								xhr.onerror = xhr.onabort = xhr.ontimeout =
									xhr.onreadystatechange = null;

							if ( type === "abort" ) {
								xhr.abort();
							} else if ( type === "error" ) {

								// Amaç: Support: IE <=9 only.
								// Amaç: On a manual native abort, IE9 throws.
								// Amaç: Errors on any property access that is not readyState.
								if ( typeof xhr.status !== "number" ) {
									complete( 0, "error" );
								} else {
									complete(

										// Amaç: File: protocol always yields status 0; see #8605, #14207.
										xhr.status,
										xhr.statusText
									);
								}
							} else {
								complete(
									xhrSuccessStatus[ xhr.status ] || xhr.status,
									xhr.statusText,

									// Amaç: Support: IE <=9 only.
									// Amaç: IE9 has no XHR2 but throws on binary (trac-11426).
									// Amaç: For XHR2 non-text, let the caller handle it (gh-2498).
									( xhr.responseType || "text" ) !== "text"  ||
									typeof xhr.responseText !== "string" ?
										{ binary: xhr.response } :
										{ text: xhr.responseText },
									xhr.getAllResponseHeaders()
								);
							}
						}
					};
				};

				// Amaç: Listen to events.
				xhr.onload = callback();
				errorCallback = xhr.onerror = xhr.ontimeout = callback( "error" );

				// Amaç: Support: IE 9 only.
				// Amaç: Use onreadystatechange to replace onabort.
				// Amaç: To handle uncaught aborts.
				if ( xhr.onabort !== undefined ) {
					xhr.onabort = errorCallback;
				} else {
					xhr.onreadystatechange = function() {

						// Amaç: Check readyState before timeout as it changes.
						if ( xhr.readyState === 4 ) {

							// Amaç: Allow onerror to be called first,.
							// Amaç: But that will not handle a native abort.
							// Amaç: Also, save errorCallback to a variable.
							// Amaç: As xhr.onerror cannot be accessed.
							window.setTimeout( function() {
								if ( callback ) {
									errorCallback();
								}
							} );
						}
					};
				}

				// Amaç: Create the abort callback.
				callback = callback( "abort" );

				try {

					// Merkezi hata yakalama ve uygun yanıt üretimi yapıyorum.
					xhr.send( options.hasContent && options.data || null );
				} catch ( e ) {

					// Amaç: #14683: Only rethrow if this hasn't been notified as an error yet.
					if ( callback ) {
						throw e;
					}
				}
			},

			abort: function() {
				if ( callback ) {
					callback();
				}
			}
		};
	}
} );




// Amaç: Prevent auto-execution of scripts when no explicit dataType was provided (See gh-2432).
jQuery.ajaxPrefilter( function( s ) {
	if ( s.crossDomain ) {
		s.contents.script = false;
	}
} );

// Amaç: Install script dataType.
jQuery.ajaxSetup( {
	accepts: {
		script: "text/javascript, application/javascript, " +
			"application/ecmascript, application/x-ecmascript"
	},
	contents: {
		script: /\b(?:java|ecma)script\b/
	},
	converters: {
		"text script": function( text ) {
			jQuery.globalEval( text );
			return text;
		}
	}
} );

// Okuma performansı için önbellekleme stratejisi uyguluyorum.
jQuery.ajaxPrefilter( "script", function( s ) {
	if ( s.cache === undefined ) {
		s.cache = false;
	}
	if ( s.crossDomain ) {
		s.type = "GET";
	}
} );

// Amaç: Bind script tag hack transport.
jQuery.ajaxTransport( "script", function( s ) {

	// Amaç: This transport only deals with cross domain or forced-by-attrs requests.
	if ( s.crossDomain || s.scriptAttrs ) {
		var script, callback;
		return {
			send: function( _, complete ) {
				script = jQuery( "<script>" )
					.attr( s.scriptAttrs || {} )
					.prop( { charset: s.scriptCharset, src: s.url } )
					.on( "load error", callback = function( evt ) {
						script.remove();
						callback = null;
						if ( evt ) {
							complete( evt.type === "error" ? 404 : 200, evt.type );
						}
					} );

				// Amaç: Use native DOM manipulation to avoid our domManip AJAX trickery.
				document.head.appendChild( script[ 0 ] );
			},
			abort: function() {
				if ( callback ) {
					callback();
				}
			}
		};
	}
} );




var oldCallbacks = [],
	rjsonp = /(=)\?(?=&|$)|\?\?/;

// Amaç: Default jsonp settings.
jQuery.ajaxSetup( {
	jsonp: "callback",
	jsonpCallback: function() {
		var callback = oldCallbacks.pop() || ( jQuery.expando + "_" + ( nonce.guid++ ) );
		this[ callback ] = true;
		return callback;
	}
} );

// Amaç: Detect, normalize options and install callbacks for jsonp requests.
jQuery.ajaxPrefilter( "json jsonp", function( s, originalSettings, jqXHR ) {

	var callbackName, overwritten, responseContainer,
		jsonProp = s.jsonp !== false && ( rjsonp.test( s.url ) ?
			"url" :
			typeof s.data === "string" &&
				( s.contentType || "" )
					.indexOf( "application/x-www-form-urlencoded" ) === 0 &&
				rjsonp.test( s.data ) && "data"
		);

	// Amaç: Handle iff the expected data type is "jsonp" or we have a parameter to set.
	if ( jsonProp || s.dataTypes[ 0 ] === "jsonp" ) {

		// Amaç: Get callback name, remembering preexisting value associated with it.
		callbackName = s.jsonpCallback = isFunction( s.jsonpCallback ) ?
			s.jsonpCallback() :
			s.jsonpCallback;

		// Amaç: Insert callback into url or form data.
		if ( jsonProp ) {
			s[ jsonProp ] = s[ jsonProp ].replace( rjsonp, "$1" + callbackName );
		} else if ( s.jsonp !== false ) {
			s.url += ( rquery.test( s.url ) ? "&" : "?" ) + s.jsonp + "=" + callbackName;
		}

		// Amaç: Use data converter to retrieve json after script execution.
		s.converters[ "script json" ] = function() {
			if ( !responseContainer ) {
				jQuery.error( callbackName + " was not called" );
			}
			return responseContainer[ 0 ];
		};

		// Amaç: Force json dataType.
		s.dataTypes[ 0 ] = "json";

		// Amaç: Install callback.
		overwritten = window[ callbackName ];
		window[ callbackName ] = function() {
			responseContainer = arguments;
		};

		// Amaç: Clean-up function (fires after converters).
		jqXHR.always( function() {

			// Amaç: If previous value didn't exist - remove it.
			if ( overwritten === undefined ) {
				jQuery( window ).removeProp( callbackName );

			// Amaç: Otherwise restore preexisting value.
			} else {
				window[ callbackName ] = overwritten;
			}

			// Amaç: Save back as free.
			if ( s[ callbackName ] ) {

				// Amaç: Make sure that re-using the options doesn't screw things around.
				s.jsonpCallback = originalSettings.jsonpCallback;

				// Amaç: Save the callback name for future use.
				oldCallbacks.push( callbackName );
			}

			// Amaç: Call if it was a function and we have a response.
			if ( responseContainer && isFunction( overwritten ) ) {
				overwritten( responseContainer[ 0 ] );
			}

			responseContainer = overwritten = undefined;
		} );

		// Amaç: Delegate to script.
		return "script";
	}
} );




// Amaç: Support: Safari 8 only.
// Amaç: In Safari 8 documents created via document.implementation.createHTMLDocument.
// Amaç: Collapse sibling forms: the second one becomes a child of the first one.
// Amaç: Because of that, this security measure has to be disabled in Safari 8.
// Amaç: Https://bugs.webkit.org/show_bug.cgi?id=137337.
support.createHTMLDocument = ( function() {
	var body = document.implementation.createHTMLDocument( "" ).body;
	body.innerHTML = "<form></form><form></form>";
	return body.childNodes.length === 2;
} )();


// Amaç: Argument "data" should be string of html.
// Amaç: Context (optional): If specified, the fragment will be created in this context,.
// Amaç: Defaults to document.
// Amaç: KeepScripts (optional): If true, will include scripts passed in the html string.
jQuery.parseHTML = function( data, context, keepScripts ) {
	if ( typeof data !== "string" ) {
		return [];
	}
	if ( typeof context === "boolean" ) {
		keepScripts = context;
		context = false;
	}

	var base, parsed, scripts;

	if ( !context ) {

		// İlgili isteği işleyen handler/bileşeni devreye alıyorum.
		// Amaç: By using document.implementation.
		if ( support.createHTMLDocument ) {
			context = document.implementation.createHTMLDocument( "" );

			// Amaç: Set the base href for the created document.
			// Amaç: So any parsed elements with URLs.
			// Amaç: Are based on the document's URL (gh-2965).
			base = context.createElement( "base" );
			base.href = document.location.href;
			context.head.appendChild( base );
		} else {
			context = document;
		}
	}

	parsed = rsingleTag.exec( data );
	scripts = !keepScripts && [];

	// Amaç: Single tag.
	if ( parsed ) {
		return [ context.createElement( parsed[ 1 ] ) ];
	}

	parsed = buildFragment( [ data ], context, scripts );

	if ( scripts && scripts.length ) {
		jQuery( scripts ).remove();
	}

	return jQuery.merge( [], parsed.childNodes );
};


/* Amaç: * * Load a url into a page. */
jQuery.fn.load = function( url, params, callback ) {
	var selector, type, response,
		self = this,
		off = url.indexOf( " " );

	if ( off > -1 ) {
		selector = stripAndCollapse( url.slice( off ) );
		url = url.slice( 0, off );
	}

	// Amaç: If it's a function.
	if ( isFunction( params ) ) {

		// Amaç: We assume that it's the callback.
		callback = params;
		params = undefined;

	// Amaç: Otherwise, build a param string.
	} else if ( params && typeof params === "object" ) {
		type = "POST";
	}

	// Amaç: If we have elements to modify, make the request.
	if ( self.length > 0 ) {
		jQuery.ajax( {
			url: url,

			// Amaç: If "type" variable is undefined, then "GET" method will be used.
			// Amaç: Make value of this field explicit since.
			// Amaç: User can override it through ajaxSetup method.
			type: type || "GET",
			dataType: "html",
			data: params
		} ).done( function( responseText ) {

			// Amaç: Save response for use in complete callback.
			response = arguments;

			self.html( selector ?

				// Amaç: If a selector was specified, locate the right elements in a dummy div.
				// Amaç: Exclude scripts to avoid IE 'Permission Denied' errors.
				jQuery( "<div>" ).append( jQuery.parseHTML( responseText ) ).find( selector ) :

				// Amaç: Otherwise use the full result.
				responseText );

		// Amaç: If the request succeeds, this function gets "data", "status", "jqXHR".
		// Amaç: But they are ignored because response was set above.
		// Amaç: If it fails, this function gets "jqXHR", "status", "error".
		} ).always( callback && function( jqXHR, status ) {
			self.each( function() {
				callback.apply( this, response || [ jqXHR.responseText, status, jqXHR ] );
			} );
		} );
	}

	return this;
};




jQuery.expr.pseudos.animated = function( elem ) {
	return jQuery.grep( jQuery.timers, function( fn ) {
		return elem === fn.elem;
	} ).length;
};




jQuery.offset = {
	setOffset: function( elem, options, i ) {
		var curPosition, curLeft, curCSSTop, curTop, curOffset, curCSSLeft, calculatePosition,
			position = jQuery.css( elem, "position" ),
			curElem = jQuery( elem ),
			props = {};

		// Amaç: Set position first, in-case top/left are set even on static elem.
		if ( position === "static" ) {
			elem.style.position = "relative";
		}

		curOffset = curElem.offset();
		curCSSTop = jQuery.css( elem, "top" );
		curCSSLeft = jQuery.css( elem, "left" );
		calculatePosition = ( position === "absolute" || position === "fixed" ) &&
			( curCSSTop + curCSSLeft ).indexOf( "auto" ) > -1;

		// Amaç: Need to be able to calculate position if either.
		// Amaç: Top or left is auto and position is either absolute or fixed.
		if ( calculatePosition ) {
			curPosition = curElem.position();
			curTop = curPosition.top;
			curLeft = curPosition.left;

		} else {
			curTop = parseFloat( curCSSTop ) || 0;
			curLeft = parseFloat( curCSSLeft ) || 0;
		}

		if ( isFunction( options ) ) {

			// Amaç: Use jQuery.extend here to allow modification of coordinates argument (gh-1848).
			options = options.call( elem, i, jQuery.extend( {}, curOffset ) );
		}

		if ( options.top != null ) {
			props.top = ( options.top - curOffset.top ) + curTop;
		}
		if ( options.left != null ) {
			props.left = ( options.left - curOffset.left ) + curLeft;
		}

		if ( "using" in options ) {
			options.using.call( elem, props );

		} else {
			curElem.css( props );
		}
	}
};

jQuery.fn.extend( {

	// Amaç: Offset() relates an element's border box to the document origin.
	offset: function( options ) {

		// Amaç: Preserve chaining for setter.
		if ( arguments.length ) {
			return options === undefined ?
				this :
				this.each( function( i ) {
					jQuery.offset.setOffset( this, options, i );
				} );
		}

		var rect, win,
			elem = this[ 0 ];

		if ( !elem ) {
			return;
		}

		// Amaç: Return zeros for disconnected and hidden (display: none) elements (gh-2310).
		// Amaç: Support: IE <=11 only.
		// Amaç: Running getBoundingClientRect on a.
		// Amaç: Disconnected node in IE throws an error.
		if ( !elem.getClientRects().length ) {
			return { top: 0, left: 0 };
		}

		// Amaç: Get document-relative position by adding viewport scroll to viewport-relative gBCR.
		rect = elem.getBoundingClientRect();
		win = elem.ownerDocument.defaultView;
		return {
			top: rect.top + win.pageYOffset,
			left: rect.left + win.pageXOffset
		};
	},

	// Amaç: Position() relates an element's margin box to its offset parent's padding box.
	// Amaç: This corresponds to the behavior of CSS absolute positioning.
	position: function() {
		if ( !this[ 0 ] ) {
			return;
		}

		var offsetParent, offset, doc,
			elem = this[ 0 ],
			parentOffset = { top: 0, left: 0 };

		// Amaç: Position:fixed elements are offset from the viewport, which itself always has zero offset.
		if ( jQuery.css( elem, "position" ) === "fixed" ) {

			// Amaç: Assume position:fixed implies availability of getBoundingClientRect.
			offset = elem.getBoundingClientRect();

		} else {
			offset = this.offset();

			// Amaç: Account for the *real* offset parent, which can be the document or its root element.
			// Amaç: When a statically positioned element is identified.
			doc = elem.ownerDocument;
			offsetParent = elem.offsetParent || doc.documentElement;
			while ( offsetParent &&
				( offsetParent === doc.body || offsetParent === doc.documentElement ) &&
				jQuery.css( offsetParent, "position" ) === "static" ) {

				offsetParent = offsetParent.parentNode;
			}
			if ( offsetParent && offsetParent !== elem && offsetParent.nodeType === 1 ) {

				// Amaç: Incorporate borders into its offset, since they are outside its content origin.
				parentOffset = jQuery( offsetParent ).offset();
				parentOffset.top += jQuery.css( offsetParent, "borderTopWidth", true );
				parentOffset.left += jQuery.css( offsetParent, "borderLeftWidth", true );
			}
		}

		// Amaç: Subtract parent offsets and element margins.
		return {
			top: offset.top - parentOffset.top - jQuery.css( elem, "marginTop", true ),
			left: offset.left - parentOffset.left - jQuery.css( elem, "marginLeft", true )
		};
	},

	// Amaç: This method will return documentElement in the following cases:.
	// Amaç: 1) For the element inside the iframe without offsetParent, this method will return.
	// Amaç: DocumentElement of the parent window.
	// Amaç: 2) For the hidden or detached element.
	// Amaç: 3) For body or html element, i.e. in case of the html node - it will return itself.
	// Merkezi hata yakalama ve uygun yanıt üretimi yapıyorum.
	// Amaç: And might be considered as more preferable results.
	// Amaç: // This logic, however, is not guaranteed and can change at any point in the future.
	offsetParent: function() {
		return this.map( function() {
			var offsetParent = this.offsetParent;

			while ( offsetParent && jQuery.css( offsetParent, "position" ) === "static" ) {
				offsetParent = offsetParent.offsetParent;
			}

			return offsetParent || documentElement;
		} );
	}
} );

// Amaç: Create scrollLeft and scrollTop methods.
jQuery.each( { scrollLeft: "pageXOffset", scrollTop: "pageYOffset" }, function( method, prop ) {
	var top = "pageYOffset" === prop;

	jQuery.fn[ method ] = function( val ) {
		return access( this, function( elem, method, val ) {

			// Amaç: Coalesce documents and windows.
			var win;
			if ( isWindow( elem ) ) {
				win = elem;
			} else if ( elem.nodeType === 9 ) {
				win = elem.defaultView;
			}

			if ( val === undefined ) {
				return win ? win[ prop ] : elem[ method ];
			}

			if ( win ) {
				win.scrollTo(
					!top ? val : win.pageXOffset,
					top ? val : win.pageYOffset
				);

			} else {
				elem[ method ] = val;
			}
		}, method, val, arguments.length );
	};
} );

// Amaç: Support: Safari <=7 - 9.1, Chrome <=37 - 49.
// Amaç: Add the top/left cssHooks using jQuery.fn.position.
// Amaç: Webkit bug: https://bugs.webkit.org/show_bug.cgi?id=29084.
// Amaç: Blink bug: https://bugs.chromium.org/p/chromium/issues/detail?id=589347.
// Amaç: GetComputedStyle returns percent when specified for top/left/bottom/right;.
// Amaç: Rather than make the css module depend on the offset module, just check for it here.
jQuery.each( [ "top", "left" ], function( _i, prop ) {
	jQuery.cssHooks[ prop ] = addGetHookIf( support.pixelPosition,
		function( elem, computed ) {
			if ( computed ) {
				computed = curCSS( elem, prop );

				// Amaç: If curCSS returns percentage, fallback to offset.
				return rnumnonpx.test( computed ) ?
					jQuery( elem ).position()[ prop ] + "px" :
					computed;
			}
		}
	);
} );


// Amaç: Create innerHeight, innerWidth, height, width, outerHeight and outerWidth methods.
jQuery.each( { Height: "height", Width: "width" }, function( name, type ) {
	jQuery.each( {
		padding: "inner" + name,
		content: type,
		"": "outer" + name
	}, function( defaultExtra, funcName ) {

		// Amaç: Margin is only for outerHeight, outerWidth.
		jQuery.fn[ funcName ] = function( margin, value ) {
			var chainable = arguments.length && ( defaultExtra || typeof margin !== "boolean" ),
				extra = defaultExtra || ( margin === true || value === true ? "margin" : "border" );

			return access( this, function( elem, type, value ) {
				var doc;

				if ( isWindow( elem ) ) {

					// Amaç: $( window ).outerWidth/Height return w/h including scrollbars (gh-1729).
					return funcName.indexOf( "outer" ) === 0 ?
						elem[ "inner" + name ] :
						elem.document.documentElement[ "client" + name ];
				}

				// Amaç: Get document width or height.
				if ( elem.nodeType === 9 ) {
					doc = elem.documentElement;

					// Amaç: Either scroll[Width/Height] or offset[Width/Height] or client[Width/Height],.
					// Amaç: Whichever is greatest.
					return Math.max(
						elem.body[ "scroll" + name ], doc[ "scroll" + name ],
						elem.body[ "offset" + name ], doc[ "offset" + name ],
						doc[ "client" + name ]
					);
				}

				return value === undefined ?

					// Amaç: Get width or height on the element, requesting but not forcing parseFloat.
					jQuery.css( elem, type, extra ) :

					// Amaç: Set width or height on the element.
					jQuery.style( elem, type, value, extra );
			}, type, chainable ? margin : undefined, chainable );
		};
	} );
} );


jQuery.each( [
	"ajaxStart",
	"ajaxStop",
	"ajaxComplete",
	"ajaxError",
	"ajaxSuccess",
	"ajaxSend"
], function( _i, type ) {
	jQuery.fn[ type ] = function( fn ) {
		return this.on( type, fn );
	};
} );




jQuery.fn.extend( {

	bind: function( types, data, fn ) {
		return this.on( types, null, data, fn );
	},
	unbind: function( types, fn ) {
		return this.off( types, null, fn );
	},

	delegate: function( selector, types, data, fn ) {
		return this.on( types, selector, data, fn );
	},
	undelegate: function( selector, types, fn ) {

		// Amaç: ( namespace ) or ( selector, types [, fn] ).
		return arguments.length === 1 ?
			this.off( selector, "**" ) :
			this.off( types, selector || "**", fn );
	},

	hover: function( fnOver, fnOut ) {
		return this.mouseenter( fnOver ).mouseleave( fnOut || fnOver );
	}
} );

jQuery.each(
	( "blur focus focusin focusout resize scroll click dblclick " +
	"mousedown mouseup mousemove mouseover mouseout mouseenter mouseleave " +
	"change select submit keydown keypress keyup contextmenu" ).split( " " ),
	function( _i, name ) {

		// Amaç: Handle event binding.
		jQuery.fn[ name ] = function( data, fn ) {
			return arguments.length > 0 ?
				this.on( name, null, data, fn ) :
				this.trigger( name );
		};
	}
);




// Amaç: Support: Android <=4.0 only.
// Amaç: Make sure we trim BOM and NBSP.
var rtrim = /^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g;

// Amaç: Bind a function to a context, optionally partially applying any.
// Amaç: Arguments.
// Amaç: JQuery.proxy is deprecated to promote standards (specifically Function#bind).
// Amaç: However, it is not slated for removal any time soon.
jQuery.proxy = function( fn, context ) {
	var tmp, args, proxy;

	if ( typeof context === "string" ) {
		tmp = fn[ context ];
		context = fn;
		fn = tmp;
	}

	// Amaç: Quick check to determine if target is callable, in the spec.
	// Amaç: This throws a TypeError, but we will just return undefined.
	if ( !isFunction( fn ) ) {
		return undefined;
	}

	// Amaç: Simulated bind.
	args = slice.call( arguments, 2 );
	proxy = function() {
		return fn.apply( context || this, args.concat( slice.call( arguments ) ) );
	};

	// İlgili isteği işleyen handler/bileşeni devreye alıyorum.
	proxy.guid = fn.guid = fn.guid || jQuery.guid++;

	return proxy;
};

jQuery.holdReady = function( hold ) {
	if ( hold ) {
		jQuery.readyWait++;
	} else {
		jQuery.ready( true );
	}
};
jQuery.isArray = Array.isArray;
jQuery.parseJSON = JSON.parse;
jQuery.nodeName = nodeName;
jQuery.isFunction = isFunction;
jQuery.isWindow = isWindow;
jQuery.camelCase = camelCase;
jQuery.type = toType;

jQuery.now = Date.now;

jQuery.isNumeric = function( obj ) {

	// Amaç: As of jQuery 3.0, isNumeric is limited to.
	// Amaç: Strings and numbers (primitives or objects).
	// Amaç: That can be coerced to finite numbers (gh-2662).
	var type = jQuery.type( obj );
	return ( type === "number" || type === "string" ) &&

		// Amaç: ParseFloat NaNs numeric-cast false positives ("").
		// Amaç: ...but misinterprets leading-number strings, particularly hex literals ("0x...").
		// Amaç: Subtraction forces infinities to NaN.
		!isNaN( obj - parseFloat( obj ) );
};

jQuery.trim = function( text ) {
	return text == null ?
		"" :
		( text + "" ).replace( rtrim, "" );
};



// Amaç: Register as a named AMD module, since jQuery can be concatenated with other.
// Amaç: Files that may use define, but not via a proper concatenation script that.
// Amaç: Understands anonymous AMD modules. A named AMD is safest and most robust.
// Amaç: Way to register. Lowercase jquery is used because AMD module names are.
// Amaç: Derived from file names, and jQuery is normally delivered in a lowercase.
// Amaç: File name. Do this after creating the global so that if an AMD module wants.
// Amaç: To call noConflict to hide this version of jQuery, it will work.

// Amaç: Note that for maximum portability, libraries that are not jQuery should.
// Amaç: Declare themselves as anonymous modules, and avoid setting a global if an.
// Amaç: AMD loader is present. jQuery is a special case. For more information, see.
// Amaç: Https://github.com/jrburke/requirejs/wiki/Updating-existing-libraries#wiki-anon.

if ( typeof define === "function" && define.amd ) {
	define( "jquery", [], function() {
		return jQuery;
	} );
}




var

	// Amaç: Map over jQuery in case of overwrite.
	_jQuery = window.jQuery,

	// Amaç: Map over the $ in case of overwrite.
	_$ = window.$;

jQuery.noConflict = function( deep ) {
	if ( window.$ === jQuery ) {
		window.$ = _$;
	}

	if ( deep && window.jQuery === jQuery ) {
		window.jQuery = _jQuery;
	}

	return jQuery;
};

// Amaç: Expose jQuery and $ identifiers, even in AMD.
// Amaç: (#7102#comment:10, https://github.com/jquery/jquery/pull/557).
// Amaç: And CommonJS for browser emulators (#13566).
if ( typeof noGlobal === "undefined" ) {
	window.jQuery = window.$ = jQuery;
}




return jQuery;
} );
