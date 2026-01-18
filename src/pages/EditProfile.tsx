import { useState } from "react";
import { User, Mail } from "lucide-react";
import MobileLayout from "@/components/layout/MobileLayout";
import Header from "@/components/layout/Header";
import ProfileHeaderEditable from "@/components/profile/ProfileHeaderEditable";
import FormInput from "@/components/profile/FormInput";
import PrimaryButton from "@/components/ui/primary-button";

const EditProfile = () => {
  const [formData, setFormData] = useState({
    firstName: "Ethan",
    lastName: "Cole",
    email: "ethancoleu@gmail.com",
    additionalName: "Emah",
  });

  const handleUpdate = () => {
    console.log("Updating profile:", formData);
  };

  return (
    <MobileLayout>
      <div className="flex flex-col gap-6 animate-fade-in">
        <Header title="Edit profile" />

        <div className="flex flex-col gap-6 px-4">
          <ProfileHeaderEditable
            name="Ethan Cole"
            email="ethancoleu@gmail.com"
          />

          <div className="space-y-4">
            <h3 className="text-sm font-medium text-muted-foreground">Account Settings</h3>
            
            <FormInput
              label="First Name"
              value={formData.firstName}
              onChange={(value) => setFormData({ ...formData, firstName: value })}
              icon={<User className="h-5 w-5" />}
            />

            <FormInput
              label="Last Name"
              value={formData.lastName}
              onChange={(value) => setFormData({ ...formData, lastName: value })}
              icon={<User className="h-5 w-5" />}
            />

            <FormInput
              label="Email"
              value={formData.email}
              onChange={(value) => setFormData({ ...formData, email: value })}
              icon={<Mail className="h-5 w-5" />}
              type="email"
            />

            <FormInput
              label="Last name"
              value={formData.additionalName}
              onChange={(value) => setFormData({ ...formData, additionalName: value })}
              icon={<User className="h-5 w-5" />}
            />
          </div>

          <div className="mt-4">
            <PrimaryButton onClick={handleUpdate}>
              Update
            </PrimaryButton>
          </div>
        </div>
      </div>
    </MobileLayout>
  );
};

export default EditProfile;
