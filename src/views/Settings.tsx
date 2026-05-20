import { Link } from 'react-router-dom'
import { useStore } from '@/store'
import InputDigit from '@/shared/ui/InputDigit/InputDigit'

export default function Settings() {
  const minimumAgeInMonths = useStore((state) => state.minimumAgeInMonths)
  const setMinimumAgeInMonths = useStore((state) => state.setMinimumAgeInMonths)

  const onMinimumAgeInMonthsInputChange = (value: number) => {
    setMinimumAgeInMonths(value)
  }

  return (
    <div className="flex flex-col gap-4">
      <Link to="/" className="text-violet-600 hover:underline text-sm">
        &larr; Back
      </Link>

      <h1 className="text-xl font-bold text-gray-700">Settings</h1>

      <InputDigit
        value={minimumAgeInMonths}
        id={'min-age-input'}
        onChangeValue={onMinimumAgeInMonthsInputChange}
        label={'MINIMUM AGE'}
      >
        <span className="text-gray-600">months</span>
      </InputDigit>
    </div>
  )
}
