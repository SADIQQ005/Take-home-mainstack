"use client"

interface FloatingAvatarsProps {
  avatars?: Array<{ initials: string; color: string }>
}

export function FloatingAvatars({ avatars = [] }: FloatingAvatarsProps) {
  const defaultAvatars = [
    { initials: "O", color: "bg-purple-500" },
    { initials: "M", color: "bg-blue-500" },
  ]

  const displayAvatars = avatars.length > 0 ? avatars : defaultAvatars

  return (
    <>
      {/* Top Right */}
      <div className="fixed top-24 right-6 z-20">
        <div className="flex flex-col gap-3">
          {displayAvatars.slice(0, 2).map((avatar, idx) => (
            <div
              key={idx}
              className={`w-14 h-14 ${avatar.color} rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg border-4 border-white`}
            >
              {avatar.initials}
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Left - Stacked avatars */}
      <div className="fixed bottom-24 left-6 z-20">
        <div className="flex items-center gap-2">
          {displayAvatars.slice(0, 2).map((avatar, idx) => (
            <div
              key={idx}
              className={`w-12 h-12 ${avatar.color} rounded-full flex items-center justify-center text-white font-bold text-sm shadow-lg border-2 border-white`}
            >
              {avatar.initials}
            </div>
          ))}
          {displayAvatars.length > 2 && (
            <div className="w-12 h-12 bg-gray-700 rounded-full flex items-center justify-center text-white font-bold text-sm shadow-lg border-2 border-white">
              +{displayAvatars.length - 2}
            </div>
          )}
        </div>
      </div>
    </>
  )
}
