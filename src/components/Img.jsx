import { img, imageAlt } from '../data/site'

/** Responsive picture: phones download the 640 px version. Pass alt="" when the picture is only decoration. */
export default function Img({ name, alt = imageAlt[name] ?? '', sizes = '(max-width: 700px) 92vw, 46vw', loading = 'lazy', ...rest }) {
  return <img src={img(name)} srcSet={`${img(name, true)} 640w, ${img(name)} 1280w`} sizes={sizes} alt={alt} loading={loading} decoding="async" {...rest} />
}
