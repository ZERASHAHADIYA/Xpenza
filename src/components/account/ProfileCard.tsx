interface ProfileCardProps {
  name: string;
  email: string;
  avatarUrl?: string;
}

const ProfileCard = ({ name, email, avatarUrl }: ProfileCardProps) => {
  return (
    <div className="rounded-2xl bg-card p-6 shadow-card">
      <div className="flex items-center gap-4">
        <div className="h-16 w-16 overflow-hidden rounded-full bg-primary-light">
          {avatarUrl ? (
            <img src={avatarUrl} alt={name} className="h-full w-full object-cover" />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-2xl font-bold text-primary">
              {name.charAt(0)}
            </div>
          )}
        </div>
        <div>
          <h2 className="text-lg font-semibold text-foreground">{name}</h2>
          <p className="text-sm text-muted-foreground">{email}</p>
        </div>
      </div>
      
      {/* Pagination dots */}
      <div className="mt-4 flex justify-center gap-2">
        <div className="h-2 w-2 rounded-full bg-primary" />
        <div className="h-2 w-2 rounded-full bg-muted" />
        <div className="h-2 w-2 rounded-full bg-muted" />
      </div>
    </div>
  );
};

export default ProfileCard;
