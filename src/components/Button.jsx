export default function Button({ children, href, onClick }) {
  const base = 'px-6 py-3 rounded-lg font-semibold bg-blue-600 hover:bg-blue-700 text-white transition-colors'
  return href ? (
    <a href={href} className={base}>{children}</a>
  ) : (
    <button onClick={onClick} className={base}>{children}</button>
  )
}
