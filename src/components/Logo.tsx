import Image from 'next/image'

interface LogoProps {
  className?: string
  width?: number
  height?: number
  showText?: boolean
  variant?: 'default' | 'white' | 'dark'
}

export default function Logo({ 
  className = '', 
  width = 40, 
  height = 40, 
  showText = true, 
  variant = 'default' 
}: LogoProps) {
  const textColor = variant === 'white' ? 'text-white' : 
                   variant === 'dark' ? 'text-omega-dark' : 
                   'text-omega-primary'

  return (
    <div className={`flex items-center space-x-3 ${className}`}>
      <div className="relative">
        <Image
          src="/images/logo-omultiservices-01.png"
          alt="OMEGA Multi Services Logo"
          width={width}
          height={height}
          className="object-contain"
          priority
        />
      </div>
      {showText && (
        <div className="flex flex-col">
          <span className={`font-bold text-xl leading-tight ${textColor}`}>
            OMEGA
          </span>
          <span className={`text-xs font-medium leading-tight ${textColor} opacity-80`}>
            MULTI SERVICES
          </span>
        </div>
      )}
    </div>
  )
}
