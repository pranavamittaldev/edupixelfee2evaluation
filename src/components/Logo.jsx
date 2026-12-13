// The EduPixel logo image + "EDUPIXEL" text, used in the header and drawer
export default function Logo({ small = false }) {
  return (
    <>
      <img
        src="/logo.png"
        alt="EduPixel Logo"
        className={small ? 'h-8 w-auto object-contain' : 'h-9 md:h-11 w-auto object-contain shrink-0'}
      />
      <span
        className={
          small
            ? 'brand-logo-text text-2xl uppercase flex items-center'
            : 'brand-logo-text text-xl md:text-2xl uppercase flex items-center shrink-0 whitespace-nowrap'
        }
      >
        <span style={{ color: '#366a19' }}>EDU</span>
        <span style={{ color: '#365e9f' }}>PIXEL</span>
      </span>
    </>
  )
}
