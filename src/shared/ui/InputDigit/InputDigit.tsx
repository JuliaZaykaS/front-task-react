import { formatNumbers } from '@/shared/utils/formatNumbers'
import { InputHTMLAttributes, ReactNode, useEffect, useRef, useState } from 'react'

interface IInputDigitProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'value'> {
  value: number
  onChangeValue: (value: number) => void
  children?: ReactNode
  label?: string
}
const InputDigit = (props: IInputDigitProps) => {
  const { value, placeholder = 0, onChangeValue, children, label, id, ...otherProps } = props

  const [isFocus, setIsFocus] = useState(false)

  const [inputValue, setInputValue] = useState(formatNumbers(String(value)))
  const inputRef = useRef<HTMLInputElement>(null)

  const MIN_WIDTH = 72
  const letterWidth = 18

  const resize = () => {
    const el = inputRef.current
    if (!el) return

    el.style.width = '0px'

    const contentWidth = el.scrollWidth > MIN_WIDTH ? el.scrollWidth + letterWidth : el.scrollWidth

    const width = Math.max(contentWidth, MIN_WIDTH)

    el.style.width = `${width}px`
  }

  useEffect(() => {
    resize()
  }, [inputValue])

  const onFocus = () => {
    setIsFocus(true)
  }
  const onBlur = () => {
    setIsFocus(false)
  }
  const onChange = (e: React.ChangeEvent<HTMLInputElement, HTMLInputElement>) => {
    const targetValue = e.target.value
    const rawValue = targetValue.replace(/\D/g, '')
    setInputValue(rawValue)

    onChangeValue(Number(rawValue))
  }

  const accentLabelClassname = 'text-[#3D06D7]'
  const accentInputClassname = `opacity-[100%] border-[1.5px] border-[#906FEE]`
  const normalInputClassname = `opacity-[30%] border border-[#CFCADF]`

  return (
    <div>
      <label
        htmlFor={id}
        className={`
            block 
            text-s
            leading-3.75
            tracking-[2%]
            font-normal 
          text-[#1E0E4C]
            font-[Koulen]
            pb-3
            ${isFocus && accentLabelClassname}
        `}
      >
        {label}
      </label>
      <div className="flex items-center gap-3">
        <input
          {...otherProps}
          type="text"
          id={id}
          ref={inputRef}
          value={formatNumbers(inputValue)}
          onChange={onChange}
          onFocus={onFocus}
          onBlur={onBlur}
          className={`
          font-[Inter]
          font-medium
          text-lg
          leading-[100%]
          tracking-normal
        text-[#1E0E4C]
          rounded-md 
          pt-2 pr-4 pl-2 pb-2
          outline-none 
          h-11
          ${isFocus ? accentInputClassname : normalInputClassname}
           `}
          placeholder={placeholder ? placeholder : '0'}
        />
        {children}
      </div>
    </div>
  )
}

export default InputDigit
