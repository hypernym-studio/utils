import { toString } from '#base'
import type { Primitive } from '#types'

/**
 * Checks if the code is running in the browser.
 *
 * @example
 *
 * ```ts
 * import { isBrowser } from '@hypernym/utils'
 *
 * isBrowser // true
 * ```
 */
export const isBrowser: boolean = typeof window !== 'undefined'

/**
 * Returns a boolean if the given value is a `null`.
 *
 * @example
 *
 * ```ts
 * import { isNull } from '@hypernym/utils'
 *
 * isNull(null) // true
 * ```
 */
export function isNull(v: any): v is null {
  return v === null
}

/**
 * Returns a boolean if the given value is a `undefined`.
 *
 * @example
 *
 * ```ts
 * import { isUndefined } from '@hypernym/utils'
 *
 * isUndefined(undefined) // true
 * ```
 */
export function isUndefined(v: any): v is undefined {
  return typeof v === 'undefined'
}

/**
 * Returns a boolean if the given value is a `string`.
 *
 * @example
 *
 * ```ts
 * import { isString } from '@hypernym/utils'
 *
 * isString('@hypernym/utils') // true
 * ```
 */
export function isString(v: any): v is string {
  return typeof v === 'string'
}

/**
 * Returns a boolean if the given value is an empty `string`.
 *
 * @example
 *
 * ```ts
 * import { isStringEmpty } from '@hypernym/utils'
 *
 * isStringEmpty('') // true
 * ```
 */
export function isStringEmpty(v: any): v is string {
  return isString(v) && v.trim().length === 0
}

/**
 * Returns a boolean if the given value is a `boolean`.
 *
 * @example
 *
 * ```ts
 * import { isBoolean } from '@hypernym/utils'
 *
 * isBoolean(true) // true
 * ```
 */
export function isBoolean(v: any): v is boolean {
  return typeof v === 'boolean'
}

/**
 * Returns a boolean if the given value is a `true`.
 *
 * @example
 *
 * ```ts
 * import { isTrue } from '@hypernym/utils'
 *
 * isTrue(true) // true
 * ```
 */
export function isTrue(v: any): v is true {
  return v === true
}

/**
 * Returns a boolean if the given value is a `false`.
 *
 * @example
 *
 * ```ts
 * import { isFalse } from '@hypernym/utils'
 *
 * isFalse(false) // true
 * ```
 */
export function isFalse(v: any): v is false {
  return v === false
}

/**
 * Returns a boolean if the given value is a `number`.
 *
 * @example
 *
 * ```ts
 * import { isNumber } from '@hypernym/utils'
 *
 * isNumber(33) // true
 * ```
 */
export function isNumber(v: any): v is number {
  return typeof v === 'number' && !isNaN(v)
}

/**
 * Returns a boolean if the given value is a `array`.
 *
 * @example
 *
 * ```ts
 * import { isArray } from '@hypernym/utils'
 *
 * isArray([]) // true
 * ```
 */
export function isArray(v: any): v is any[] {
  return Array.isArray(v)
}

/**
 * Returns a boolean if the given value is an empty `array`.
 *
 * @example
 *
 * ```ts
 * import { isArrayEmpty } from '@hypernym/utils'
 *
 * isArrayEmpty([]) // true
 * ```
 */
export function isArrayEmpty(v: any): v is any[] {
  return isArray(v) && v.length === 0
}

/**
 * Returns a boolean if the given value is a `object`.
 *
 * @example
 *
 * ```ts
 * import { isObject } from '@hypernym/utils'
 *
 * isObject({}) // true
 * ```
 */
export function isObject(v: any): v is object {
  return toString(v) === 'Object'
}

/**
 * Returns a boolean if the given value is an empty `object`.
 *
 * @example
 *
 * ```ts
 * import { isObjectEmpty } from '@hypernym/utils'
 *
 * isObjectEmpty({}) // true
 * ```
 */
export function isObjectEmpty(v: any): v is object {
  return isObject(v) && Object.keys(v).length === 0
}

/**
 * Returns a boolean if the given value is a `Function`.
 *
 * @example
 *
 * ```ts
 * import { isFunction } from '@hypernym/utils'
 *
 * isFunction(() => {}) // true
 * ```
 */
export function isFunction(v: any): v is (...args: any[]) => unknown {
  return typeof v === 'function'
}

/**
 * Returns a boolean if the given value is a `NaN`.
 *
 * @example
 *
 * ```ts
 * import { isNaNValue } from '@hypernym/utils'
 *
 * isNaNValue(NaN) // true
 * ```
 */
export function isNaNValue(v: any): v is typeof NaN {
  return typeof v === 'number' && isNaN(v)
}

/**
 * Returns a boolean if the given value is a `RegExp`.
 *
 * @example
 *
 * ```ts
 * import { isRegExp } from '@hypernym/utils'
 *
 * isRegExp(/^hypernym/) // true
 * ```
 */
export function isRegExp(v: any): v is RegExp {
  return v instanceof RegExp
}

/**
 * Returns a boolean if the given value is a `Map`.
 *
 * @example
 *
 * ```ts
 * import { isMap } from '@hypernym/utils'
 *
 * isMap(new Map()) // true
 * ```
 */
export function isMap(v: any): v is Map<any, any> {
  return v instanceof Map
}

/**
 * Returns a boolean if the given value is a `WeakMap`.
 *
 * @example
 *
 * ```ts
 * import { isWeakMap } from '@hypernym/utils'
 *
 * isWeakMap(new WeakMap()) // true
 * ```
 */
export function isWeakMap(v: any): v is WeakMap<any, any> {
  return v instanceof WeakMap
}

/**
 * Returns a boolean if the given value is a `Set`.
 *
 * @example
 *
 * ```ts
 * import { isSet } from '@hypernym/utils'
 *
 * isSet(new Set()) // true
 * ```
 */
export function isSet(v: any): v is Set<any> {
  return v instanceof Set
}

/**
 * Returns a boolean if the given value is a `WeakSet`.
 *
 * @example
 *
 * ```ts
 * import { isWeakSet } from '@hypernym/utils'
 *
 * isWeakSet(new WeakSet()) // true
 * ```
 */
export function isWeakSet(v: any): v is WeakSet<any> {
  return v instanceof WeakSet
}

/**
 * Returns a boolean if the given value is a `symbol`.
 *
 * @example
 *
 * ```ts
 * import { isSymbol } from '@hypernym/utils'
 *
 * isSymbol(Symboly('hypernym')) // true
 * ```
 */
export function isSymbol(v: any): v is symbol {
  return toString(v) === 'Symbol'
}

/**
 * Returns a boolean if the given value is a `Date`.
 *
 * @example
 *
 * ```ts
 * import { isDate } from '@hypernym/utils'
 *
 * isDate(new Date()) // true
 * ```
 */
export function isDate(v: any): v is Date {
  return v instanceof Date && !isNaN(v.valueOf())
}

/**
 * Returns a boolean if the given value is a `bigint`.
 *
 * @example
 *
 * ```ts
 * import { isBigInt } from '@hypernym/utils'
 *
 * isBigInt(1n) // true
 * ```
 */
export function isBigInt(v: any): v is bigint {
  return typeof v === 'bigint'
}

/**
 * Returns a boolean if the given value is a `Infinity`.
 *
 * @example
 *
 * ```ts
 * import { isInfinity } from '@hypernym/utils'
 *
 * isInfinity(Infinity) // true
 * ```
 */
export function isInfinity(v: any): v is number {
  return v === Infinity || v === -Infinity
}

/**
 * Returns a boolean if the given value is a `URL`.
 *
 * @example
 *
 * ```ts
 * import { isURL } from '@hypernym/utils'
 *
 * isURL(new URL('https://localhost:3000')) // true
 * ```
 */
export function isURL(v: any): v is URL {
  return v instanceof URL
}

/**
 * Returns a boolean if the given value is a `Error`.
 *
 * @example
 *
 * ```ts
 * import { isError } from '@hypernym/utils'
 *
 * isError(new Error()) // true
 * ```
 */
export function isError(v: any): v is Error {
  return v instanceof Error
}

/**
 * Returns a boolean if the given value is a `Primitive`.
 *
 * @example
 *
 * ```ts
 * import { isPrimitive } from '@hypernym/utils'
 *
 * isPrimitive(true) // true
 * ```
 */
export function isPrimitive(v: any): v is Primitive {
  return (
    isString(v) ||
    isNumber(v) ||
    isBigInt(v) ||
    isBoolean(v) ||
    isSymbol(v) ||
    isNull(v) ||
    isUndefined(v)
  )
}

/**
 * Returns a boolean if the given value is a `Element`.
 *
 * @example
 *
 * ```ts
 * import { isElement } from '@hypernym/utils'
 *
 * isElement(el) // true
 * ```
 */
export function isElement(v: any): v is Element {
  return v instanceof Element
}

/**
 * Returns a boolean if the given value is a `HTMLElement`.
 *
 * @example
 *
 * ```ts
 * import { isHtmlElement } from '@hypernym/utils'
 *
 * isHtmlElement(htmlEl) // true
 * ```
 */
export function isHtmlElement(v: any): v is HTMLElement {
  return v instanceof HTMLElement
}

/**
 * Returns a boolean if the given value is a `SVGElement`.
 *
 * @example
 *
 * ```ts
 * import { isSvgElement } from '@hypernym/utils'
 *
 * isSvgElement(svgEl) // true
 * ```
 */
export function isSvgElement(v: any): v is SVGElement {
  return v instanceof SVGElement
}

/**
 * Returns a boolean if the given value is a `NodeList`.
 *
 * @example
 *
 * ```ts
 * import { isNodeList } from '@hypernym/utils'
 *
 * isNodeList(document.querySelectorAll('div')) // true
 * ```
 */
export function isNodeList(v: any): v is NodeList {
  return v instanceof NodeList
}

/**
 * Returns a boolean if the given value is an empty `NodeList`.
 *
 * @example
 *
 * ```ts
 * import { isNodeListEmpty } from '@hypernym/utils'
 *
 * isNodeListEmpty(document.querySelectorAll('divs')) // true
 * ```
 */
export function isNodeListEmpty(v: any): v is NodeList {
  return isNodeList(v) && v.length === 0
}

/**
 * Returns a boolean if the given value is a `HTMLCollection`.
 *
 * @example
 *
 * ```ts
 * import { isHtmlCollection } from '@hypernym/utils'
 *
 * isHtmlCollection(document.getElementsByClassName('el')) // true
 * ```
 */
export function isHtmlCollection(v: any): v is HTMLCollection {
  return v instanceof HTMLCollection
}

/**
 * Returns a boolean if the given value is an empty `HTMLCollection`.
 *
 * ```ts
 * import { isHtmlCollectionEmpty } from '@hypernym/utils'
 *
 * isHtmlCollectionEmpty(document.getElementsByClassName('els')) // true
 * ```
 */
export function isHtmlCollectionEmpty(v: any): v is HTMLCollection {
  return isHtmlCollection(v) && v.length === 0
}
