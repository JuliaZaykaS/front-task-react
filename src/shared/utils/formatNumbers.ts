export const formatNumbers = (num: string) => {
  return num.replace(/\B(?=(\d{3})+(?!\d))/g, ' ')
}
