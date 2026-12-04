/**
 * The square of sky light that falls on the courtyard floor.
 * `.daylight` is placed by its chapter, `.drift` moves with the time of day as the page scrolls,
 * and `.sun` carries the patch and the coloured pool it throws back off the polished floor.
 */
export function Daylight({ className = '' }) {
  return (
    <div className={`daylight ${className}`} aria-hidden="true">
      <div className="drift">
        <div className="sun">
          <i className="pool" />
          <i className="patch" />
        </div>
      </div>
    </div>
  )
}
