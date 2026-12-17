import { brand } from '../data/site'

/** The official wordmark image. `large` loads the full-size file. */
export default function Logo({ className = '', large = false }) {
  return <img className={`logo ${className}`} src={large ? brand.logo : brand.logoSmall} width="1800" height="582" alt={brand.name} />
}
