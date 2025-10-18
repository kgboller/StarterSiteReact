import Button from './Button'

export default function Hero({ title, subtitle, ctaText, ctaLink }) {
  return (
    <section className='h-[80vh] flex flex-col justify-center items-center bg-gray-100 text-center px-4'>
      <h1 className='text-5xl font-bold mb-4'>{title}</h1>
      <p className='text-2xl mb-6'>{subtitle}</p>
      <Button href={ctaLink}>{ctaText}</Button>
    </section>
  )
}
