import BottomNavigation from "./BottomNavigation";

interface MobileLayoutProps {
  children: React.ReactNode;
}

const MobileLayout = ({ children }: MobileLayoutProps) => {
  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-md pb-24">
        {children}
      </div>
      <BottomNavigation />
    </div>
  );
};

export default MobileLayout;
