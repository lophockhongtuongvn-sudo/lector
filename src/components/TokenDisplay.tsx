interface TokenDisplayProps {
  user?: any;
}

export function TokenDisplay({ user }: TokenDisplayProps) {
  if (!user) return null;

  return (
    <div className="flex items-center space-x-2 bg-gradient-to-r from-yellow-50 to-orange-50 px-3 py-2 rounded-lg border border-yellow-200">
      <span className="text-yellow-600">🪙</span>
      <span className="font-semibold text-yellow-800">
        {user.tokens?.toLocaleString() || '0'}
      </span>
      {user.isPremium && (
        <span className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-2 py-1 rounded-full text-xs font-bold">
          PREMIUM
        </span>
      )}
    </div>
  );
}
