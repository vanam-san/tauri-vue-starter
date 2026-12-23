export interface Option {
  value: string
  label: string
}

export interface SelectOption<T extends string = string> {
  value: T
  label: string
  disabled?: boolean
  /** Consecutive options with the same group are listed under this heading. */
  group?: string
}

/** Options whose label is the value itself. */
export const toOptions = <T extends string>(values: readonly T[]): SelectOption<T>[] => values.map((value) => ({ value, label: value }))
