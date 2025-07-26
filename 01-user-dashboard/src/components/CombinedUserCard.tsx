'use client';

import Link from 'next/link';
import { useUser } from '@/lib/contexts/UserContext';
import { useBot } from '@/lib/contexts/BotContext';
import { UserIcon } from '@heroicons/react/24/outline';

export default function CombinedUserCard() {
  const { user, profile, loading: userLoading } = useUser();
  const { selectedBot, loading: botLoading } = useBot();

  if (userLoading || botLoading) {
    return (
      <div className="p-6 border-t border-gray-300/60">
        <div className="animate-pulse space-y-3">
          {/* User skeleton */}
          <div className="flex items-center p-3 rounded-xl bg-gray-100/60 border border-gray-300/50">
            <div className="w-8 h-8 bg-gray-300 rounded-lg"></div>
            <div className="ml-3 flex-1">
              <div className="h-3 bg-gray-300 rounded w-2/3"></div>
              <div className="h-2 bg-gray-300 rounded w-1/2 mt-1"></div>
            </div>
          </div>
          {/* Bot skeleton */}
          <div className="flex items-center p-3 rounded-xl bg-gray-100/60 border border-gray-300/50">
            <div className="w-8 h-8 bg-gray-300 rounded-lg"></div>
            <div className="ml-3 flex-1">
              <div className="h-3 bg-gray-300 rounded w-2/3"></div>
              <div className="h-2 bg-gray-300 rounded w-1/2 mt-1"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Определяем отображаемое имя пользователя
  const displayName = profile?.username || profile?.first_name || user?.username || user?.first_name || 'Max';
  const avatarLetter = (profile?.username || profile?.first_name || user?.username || user?.first_name || 'M').charAt(0).toUpperCase();

  return (
    <div className="p-6 border-t border-gray-300/60 space-y-3">
      {/* Карточка пользователя */}
      <Link
        href="/profile"
        className="flex items-center p-3 rounded-xl bg-gray-100/60 border border-gray-300/50 shadow-sm hover:bg-gray-200/60 hover:shadow-md transition-all duration-200 cursor-pointer group"
      >
        <div className="flex-shrink-0">
          {profile?.photo_url ? (
            <img 
              src={profile.photo_url} 
              alt={displayName}
              className="w-8 h-8 rounded-lg object-cover shadow-sm"
            />
          ) : (
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center shadow-sm">
              <span className="text-white text-xs font-bold">
                {avatarLetter}
              </span>
            </div>
          )}
        </div>
        <div className="ml-3 flex-1 min-w-0">
          <p className="text-sm font-semibold text-gray-900 tracking-wide truncate">
            {displayName}
          </p>
          <p className="text-xs text-gray-600 font-medium">
            ID: {user?.telegram_id || '422752975'}
          </p>
        </div>
        <div className="flex items-center gap-2 ml-2">
          <div className={`w-2 h-2 rounded-full ${user?.is_active ? 'bg-green-500' : 'bg-gray-400'}`}></div>
          <UserIcon className="w-4 h-4 text-gray-400 group-hover:text-gray-600 transition-colors" />
        </div>
      </Link>

      {/* Карточка выбранного бота */}
      {selectedBot ? (
        <div className="flex items-center p-3 rounded-xl bg-gradient-to-r from-blue-100/60 to-purple-100/60 border border-blue-300/50 shadow-sm">
          <div className="flex-shrink-0">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center shadow-sm">
              <span className="text-white text-xs font-bold">
                {selectedBot.shop_name.charAt(0).toUpperCase()}
              </span>
            </div>
          </div>
          <div className="ml-3 flex-1 min-w-0">
            <p className="text-sm font-semibold text-gray-900 tracking-wide truncate">
              {selectedBot.shop_name}
            </p>
            <p className="text-xs text-gray-600 font-medium truncate">
              @{selectedBot.bot_username || 'username'}
            </p>
          </div>
          <div className="ml-2">
            <div className={`w-2 h-2 rounded-full ${selectedBot.is_active ? 'bg-green-500' : 'bg-gray-400'}`}></div>
          </div>
        </div>
      ) : (
        <div className="flex items-center p-3 rounded-xl bg-gray-100/60 border border-gray-300/50">
          <div className="w-8 h-8 bg-gray-300 rounded-lg flex items-center justify-center">
            <span className="text-gray-500 text-sm">🤖</span>
          </div>
          <div className="ml-3 flex-1">
            <p className="text-sm font-semibold text-gray-500">
              Нет выбранного бота
            </p>
            <p className="text-xs text-gray-400">
              Выберите бота в дашборде
            </p>
          </div>
        </div>
      )}
    </div>
  );
} 