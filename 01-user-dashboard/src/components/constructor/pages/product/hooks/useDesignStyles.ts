import { getDesignStyles } from '../designs'
import { DesignStyleType, DesignStyles } from '../designs/types'

export const useDesignStyles = (designStyle: DesignStyleType = 'classic'): DesignStyles => {
  return getDesignStyles(designStyle)
} 