import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Textarea } from "@/components/ui/textarea";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";

const WEB_BROWSERS = [
  "Atlas",
  "Brave",
  "Chrome",
  "Comet",
  "Edge",
  "Firefox",
  "Opera",
  "Safari",
  "Other",
];

const ROLES = [
  "Artist",
  "Director",
  "Just exploring",
  "Manager",
  "Producer",
  "Other",
];

const INDUSTRIES = [
  "Advertising",
  "Artist",
  "Filmmaking",
  "Marketing",
  "Social Media",
  "Other",
];

interface BetaSignupDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function BetaSignupDialog({ open, onOpenChange }: BetaSignupDialogProps) {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    webBrowser: "",
    roles: [] as string[],
    industries: [] as string[],
    howHeard: "",
    agreedToTest: false,
  });

  const submitMutation = trpc.betaSignup.submit.useMutation({
    onSuccess: () => {
      toast.success("Thank you for signing up! We'll be in touch soon.");
      onOpenChange(false);
      // Reset form
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        webBrowser: "",
        roles: [],
        industries: [],
        howHeard: "",
        agreedToTest: false,
      });
    },
    onError: (error) => {
      toast.error(error.message || "Failed to submit. Please try again.");
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.agreedToTest) {
      toast.error("Please agree to test and give feedback");
      return;
    }

    submitMutation.mutate(formData);
  };

  const toggleRole = (role: string) => {
    setFormData(prev => ({
      ...prev,
      roles: prev.roles.includes(role)
        ? prev.roles.filter(r => r !== role)
        : [...prev.roles, role],
    }));
  };

  const toggleIndustry = (industry: string) => {
    setFormData(prev => ({
      ...prev,
      industries: prev.industries.includes(industry)
        ? prev.industries.filter(i => i !== industry)
        : [...prev.industries, industry],
    }));
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl">Apply for Early Access Beta Testing</DialogTitle>
          <DialogDescription className="text-base pt-2">
            Thanks for your interest in being a beta tester for Futuro's new storytelling studio OS. 
            Please enter the information below and someone will reach out to you shortly.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6 pt-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="firstName">
                First Name <span className="text-destructive">*</span>
              </Label>
              <Input
                id="firstName"
                required
                value={formData.firstName}
                onChange={(e) => setFormData(prev => ({ ...prev, firstName: e.target.value }))}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="lastName">
                Last Name <span className="text-destructive">*</span>
              </Label>
              <Input
                id="lastName"
                required
                value={formData.lastName}
                onChange={(e) => setFormData(prev => ({ ...prev, lastName: e.target.value }))}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">
              Email Address <span className="text-destructive">*</span>
            </Label>
            <Input
              id="email"
              type="email"
              required
              value={formData.email}
              onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="webBrowser">
              Web Browser <span className="text-destructive">*</span>
            </Label>
            <Select
              required
              value={formData.webBrowser}
              onValueChange={(value) => setFormData(prev => ({ ...prev, webBrowser: value }))}
            >
              <SelectTrigger id="webBrowser">
                <SelectValue placeholder="Select your browser" />
              </SelectTrigger>
              <SelectContent>
                {WEB_BROWSERS.map(browser => (
                  <SelectItem key={browser} value={browser}>
                    {browser}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>
              Role <span className="text-destructive">*</span> <span className="text-muted-foreground text-sm">(select all that apply)</span>
            </Label>
            <div className="grid grid-cols-2 gap-3">
              {ROLES.map(role => (
                <div key={role} className="flex items-center space-x-2">
                  <Checkbox
                    id={`role-${role}`}
                    checked={formData.roles.includes(role)}
                    onCheckedChange={() => toggleRole(role)}
                  />
                  <label
                    htmlFor={`role-${role}`}
                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                  >
                    {role}
                  </label>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <Label>
              Industry <span className="text-destructive">*</span> <span className="text-muted-foreground text-sm">(select all that apply)</span>
            </Label>
            <div className="grid grid-cols-2 gap-3">
              {INDUSTRIES.map(industry => (
                <div key={industry} className="flex items-center space-x-2">
                  <Checkbox
                    id={`industry-${industry}`}
                    checked={formData.industries.includes(industry)}
                    onCheckedChange={() => toggleIndustry(industry)}
                  />
                  <label
                    htmlFor={`industry-${industry}`}
                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                  >
                    {industry}
                  </label>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="howHeard">How did you hear about Futuro?</Label>
            <Textarea
              id="howHeard"
              value={formData.howHeard}
              onChange={(e) => setFormData(prev => ({ ...prev, howHeard: e.target.value }))}
              rows={3}
            />
          </div>

          <div className="flex items-start space-x-2">
            <Checkbox
              id="agreedToTest"
              required
              checked={formData.agreedToTest}
              onCheckedChange={(checked) => 
                setFormData(prev => ({ ...prev, agreedToTest: checked === true }))
              }
            />
            <label
              htmlFor="agreedToTest"
              className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
            >
              I am interested in testing and giving feedback of the product. <span className="text-destructive">*</span>
            </label>
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={submitMutation.isPending}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={submitMutation.isPending}
              style={{ backgroundColor: "#7054ea" }}
              className="hover:opacity-90"
            >
              {submitMutation.isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Submit
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
