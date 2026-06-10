import { Bell, Settings } from 'lucide-react'
import React from 'react'

const HeaderIcons = ({ Class }: { Class: string }) => {
  return (
      <div className={`items-center gap-2 ${Class}`}>
          {/* Notification */}
          <button className="p-2 cursor-pointer rounded-full hover:bg-zinc-800 border transition-colors duration-200 relative">
            <Bell size={20} className="text-gray-300" />
            <span
              className="absolute -top-1 -right-1 
                       min-w-[18] h-[18] 
                       px-1 text-[11px] 
                       flex items-center justify-center 
                       bg-red-500 text-white 
                       rounded-full"
            >
              1
            </span>
          </button>

          {/* Settings */}
          <button className="p-2 cursor-pointer rounded-full hover:bg-zinc-800 border transition-colors duration-200">
            <Settings size={20} className="text-gray-300" />
          </button>
        </div>
  )
}

export default HeaderIcons
