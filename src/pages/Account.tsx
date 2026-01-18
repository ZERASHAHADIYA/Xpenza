import { User, Lock, Smartphone, HelpCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";
import MobileLayout from "@/components/layout/MobileLayout";
import Header from "@/components/layout/Header";
import ProfileCard from "@/components/account/ProfileCard";
import PremiumBanner from "@/components/account/PremiumBanner";
import SettingsSection from "@/components/account/SettingsSection";

const Account = () => {
  const navigate = useNavigate();

  const accountSettings = [
    {
      icon: <User className="h-5 w-5" />,
      label: "Account Information",
      hasChevron: true,
      onClick: () => navigate("/edit-profile"),
    },
    {
      icon: <Lock className="h-5 w-5" />,
      label: "Change Password",
      hasChevron: true,
    },
    {
      icon: <Smartphone className="h-5 w-5" />,
      label: "Device",
      hasChevron: true,
    },
  ];

  const settingsItems = [
    {
      icon: <HelpCircle className="h-5 w-5" />,
      label: "Help & Support",
      hasChevron: true,
    },
    {
      label: "About",
      hasChevron: false,
    },
  ];

  return (
    <MobileLayout>
      <div className="flex flex-col gap-6 animate-fade-in">
        <Header title="Account" />

        <div className="flex flex-col gap-6 px-4">
          <ProfileCard
            name="Ethan Cole"
            email="ethancoleu@gmail.com"
          />

          <PremiumBanner />

          <SettingsSection
            title="Account Settings"
            items={accountSettings}
          />

          <SettingsSection
            title="Settings"
            items={settingsItems}
          />
        </div>
      </div>
    </MobileLayout>
  );
};

export default Account;
