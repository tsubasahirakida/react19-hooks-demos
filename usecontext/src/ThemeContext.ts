import { createContext } from 'react'
import type { Dispatch, SetStateAction } from 'react'

export type Theme = 'light' | 'dark'

// 今のテーマを渡す Context。上に ThemeContext がないときは 'light' になる
export const ThemeContext = createContext<Theme>('light')

// テーマを変える関数を渡す Context。値（テーマ）とは分けておく
export const SetThemeContext = createContext<Dispatch<SetStateAction<Theme>>>(
  () => {},
)
