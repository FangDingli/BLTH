/**
 * 轻量级 lodash 兼容层
 * 通过 Vite resolve.alias 与 tsconfig paths 透明接管 `import _ from 'lodash'`，
 * 在不修改上游核心模块的前提下移除外部 lodash CDN 依赖。
 */

function isPlainObject(value: unknown): value is Record<string, any> {
  if (typeof value !== 'object' || value === null) return false
  const proto = Object.getPrototypeOf(value)
  return proto === Object.prototype || proto === null
}

function isNil(value: unknown): value is null | undefined {
  return value === null || value === undefined
}

function isEmpty(value: unknown): boolean {
  if (value == null) return true
  if (Array.isArray(value) || typeof value === 'string') return value.length === 0
  if (value instanceof Map || value instanceof Set) return value.size === 0
  if (typeof value === 'object') return Object.keys(value).length === 0
  return true
}

function keys<T extends object>(object: T | null | undefined): string[] {
  return object == null ? [] : Object.keys(object)
}

function pick<T extends Record<string, any>>(
  object: T | null | undefined,
  ...paths: Array<string | readonly string[]>
): Record<string, any> {
  const result: Record<string, any> = {}
  if (object == null) return result
  const keyList = paths.flat()
  for (const key of keyList) {
    if (key in object) {
      result[key] = object[key]
    }
  }
  return result
}

function defaults<TObject, TSource>(object: TObject, source: TSource): TSource & TObject
function defaults<TObject, TSource1, TSource2>(
  object: TObject,
  source1: TSource1,
  source2: TSource2,
): TSource2 & TSource1 & TObject
function defaults(object: any, ...sources: any[]): any
function defaults(
  object: Record<string, any> | null | undefined,
  ...sources: Array<Record<string, any> | null | undefined>
): any {
  const target: Record<string, any> = object == null ? {} : object
  for (const source of sources) {
    if (source == null) continue
    for (const key of Object.keys(source)) {
      if (target[key] === undefined) {
        target[key] = source[key]
      }
    }
  }
  return target
}

function clonePlainDeep<T>(value: T): T {
  if (isPlainObject(value)) {
    const out: Record<string, any> = {}
    for (const key of Object.keys(value)) {
      out[key] = clonePlainDeep(value[key])
    }
    return out as T
  }
  if (Array.isArray(value)) {
    return value.map((item) => clonePlainDeep(item)) as T
  }
  return value
}

function defaultsDeep(object: any, ...sources: any[]): any {
  const target: Record<string, any> = object == null ? {} : object
  for (const source of sources) {
    if (source == null) continue
    for (const key of Object.keys(source)) {
      const targetVal = target[key]
      const sourceVal = source[key]
      if (targetVal === undefined) {
        target[key] = isPlainObject(sourceVal) ? clonePlainDeep(sourceVal) : sourceVal
      } else if (isPlainObject(targetVal) && isPlainObject(sourceVal)) {
        defaultsDeep(targetVal, sourceVal)
      }
    }
  }
  return target
}

function forOwn<T extends Record<string, any>>(
  object: T | null | undefined,
  iteratee: (value: any, key: string, obj: T) => any,
): T | null | undefined {
  if (object == null) return object
  for (const key of Object.keys(object)) {
    if (iteratee(object[key], key, object) === false) break
  }
  return object
}

function forEach<T>(
  collection: T[] | Record<string, T> | null | undefined,
  iteratee: (value: any, key: any, col: any) => any,
): typeof collection {
  if (collection == null) return collection
  if (Array.isArray(collection)) {
    for (let i = 0; i < collection.length; i++) {
      if (iteratee(collection[i], i, collection) === false) break
    }
  } else {
    for (const key of Object.keys(collection)) {
      if (iteratee(collection[key], key, collection) === false) break
    }
  }
  return collection
}

function random(lower = 0, upper?: number, floating?: boolean): number {
  let min = lower
  let max = upper
  let isFloat = Boolean(floating)

  if (max === undefined) {
    max = min
    min = 0
  }
  if (min > max) {
    ;[min, max] = [max, min]
  }
  if (isFloat || !Number.isInteger(min) || !Number.isInteger(max)) {
    isFloat = true
  }

  if (isFloat) {
    return min + Math.random() * (max - min)
  }
  return Math.floor(Math.random() * (max - min + 1)) + min
}

function shuffle<T>(collection: readonly T[] | null | undefined): T[] {
  if (!collection) return []
  const result = [...collection]
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[result[i], result[j]] = [result[j], result[i]]
  }
  return result
}

function uniqBy<T>(
  array: readonly T[] | null | undefined,
  iteratee: ((item: T) => any) | keyof T,
): T[] {
  if (!array) return []
  const seen = new Set<any>()
  const result: T[] = []
  const getKey = typeof iteratee === 'function' ? iteratee : (item: T) => item[iteratee]

  for (const item of array) {
    const key = getKey(item)
    if (!seen.has(key)) {
      seen.add(key)
      result.push(item)
    }
  }
  return result
}

function set<T extends Record<string, any>>(
  object: T,
  path: string | readonly string[],
  value: any,
): T {
  if (object == null) return object
  const segments = typeof path === 'string' ? path.split('.').filter(Boolean) : path
  if (segments.length === 0) return object

  let current: Record<string, any> = object
  for (let i = 0; i < segments.length - 1; i++) {
    const seg = segments[i]
    if (typeof current[seg] !== 'object' || current[seg] === null) {
      current[seg] = {}
    }
    current = current[seg]
  }
  current[segments[segments.length - 1]] = value
  return object
}

interface DebounceOptions {
  leading?: boolean
  trailing?: boolean
}

function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait = 0,
  options: DebounceOptions = {},
): ((...args: Parameters<T>) => void) & { cancel: () => void } {
  const leading = options.leading ?? false
  const trailing = options.trailing ?? true

  let timerId: ReturnType<typeof setTimeout> | null = null
  let lastArgs: Parameters<T> | null = null
  let lastThis: any = undefined
  let invokedLeading = false

  const invoke = () => {
    if (lastArgs !== null) {
      const args = lastArgs
      const ctx = lastThis
      lastArgs = null
      lastThis = undefined
      func.apply(ctx, args)
    }
  }

  const debounced = function (this: any, ...args: Parameters<T>) {
    lastArgs = args
    // eslint-disable-next-line @typescript-eslint/no-this-alias
    lastThis = this

    const shouldCallLeading = leading && timerId === null
    if (timerId !== null) {
      clearTimeout(timerId)
    }

    if (shouldCallLeading) {
      invokedLeading = true
      invoke()
    } else {
      invokedLeading = false
    }

    timerId = setTimeout(() => {
      timerId = null
      if (trailing && (!invokedLeading || lastArgs !== null)) {
        invoke()
      }
      invokedLeading = false
    }, wait)
  }

  debounced.cancel = () => {
    if (timerId !== null) {
      clearTimeout(timerId)
      timerId = null
    }
    lastArgs = null
    lastThis = undefined
    invokedLeading = false
  }

  return debounced
}

interface ThrottleOptions {
  leading?: boolean
  trailing?: boolean
}

function throttle<T extends (...args: any[]) => any>(
  func: T,
  wait = 0,
  options: ThrottleOptions = {},
): ((...args: Parameters<T>) => void) & { cancel: () => void } {
  const leading = options.leading ?? true
  const trailing = options.trailing ?? true

  let lastCallTime = 0
  let timerId: ReturnType<typeof setTimeout> | null = null
  let lastArgs: Parameters<T> | null = null
  let lastThis: any = undefined

  const invoke = (time: number) => {
    lastCallTime = time
    const args = lastArgs!
    const ctx = lastThis
    lastArgs = null
    lastThis = undefined
    func.apply(ctx, args)
  }

  const throttled = function (this: any, ...args: Parameters<T>) {
    const now = Date.now()
    if (!lastCallTime && !leading) {
      lastCallTime = now
    }
    const remaining = wait - (now - lastCallTime)
    lastArgs = args
    // eslint-disable-next-line @typescript-eslint/no-this-alias
    lastThis = this

    if (remaining <= 0 || remaining > wait) {
      if (timerId !== null) {
        clearTimeout(timerId)
        timerId = null
      }
      invoke(now)
    } else if (timerId === null && trailing) {
      timerId = setTimeout(() => {
        timerId = null
        if (lastArgs !== null) {
          invoke(leading ? Date.now() : 0)
        }
      }, remaining)
    }
  }

  throttled.cancel = () => {
    if (timerId !== null) {
      clearTimeout(timerId)
      timerId = null
    }
    lastCallTime = 0
    lastArgs = null
    lastThis = undefined
  }

  return throttled
}

const lodashShim = {
  isPlainObject,
  isNil,
  isEmpty,
  keys,
  pick,
  defaults,
  defaultsDeep,
  forOwn,
  forEach,
  random,
  shuffle,
  uniqBy,
  set,
  debounce,
  throttle,
}

export {
  isPlainObject,
  isNil,
  isEmpty,
  keys,
  pick,
  defaults,
  defaultsDeep,
  forOwn,
  forEach,
  random,
  shuffle,
  uniqBy,
  set,
  debounce,
  throttle,
}

export default lodashShim
