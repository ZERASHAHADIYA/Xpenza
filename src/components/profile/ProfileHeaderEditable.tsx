import { Pencil } from "lucide-react";

interface ProfileHeaderEditableProps {
  name: string;
  email: string;
  avatarUrl?: string;
  onEdit?: () => void;
}

const ProfileHeaderEditable = ({ name, email, avatarUrl, onEdit }: ProfileHeaderEditableProps) => {
  return (
    <div className="flex items-center justify-between">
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
      
      <button
        onClick={onEdit}
        className="flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-all active:scale-95"
      >
        <Pencil className="h-4 w-4" />
        Edit
      </button>
    </div>
  );
};

export default ProfileHeaderEditable;
