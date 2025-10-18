"use client"

interface AvatarProps {
  initials: string
  size?: "sm" | "md" | "lg" | "xl"
  color?: string
  className?: string
}

const sizeClasses = {
  sm: "w-8 h-8 text-xs",
  md: "w-10 h-10 text-sm",
  lg: "w-12 h-12 text-base",
  xl: "w-16 h-16 text-lg",
}

export function Avatar({ initials, size = "md", color = "bg-purple-500", className = "" }: AvatarProps) {
  return (
    <div
      className={`${sizeClasses[size]} ${color} rounded-full flex items-center justify-center text-white font-semibold ${className}`}
    >
      {initials}
    </div>
  )
}
