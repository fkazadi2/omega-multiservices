import Image from 'next/image'

interface FooterLogoProps {
  className?: string
  width?: number
  height?: number
}

export default function FooterLogo({ 
  className = '', 
  width = 120, 
  height = 60
}: FooterLogoProps) {
  return (
    <div className={`flex items-center ${className}`}>
      <Image
        src="/images/logo-omultiservices-footer.png"
        alt="OMEGA Multi Services Footer Logo"
        width={width}
        height={height}
        className="object-contain"
        priority
      />
    </div>
  )
}
