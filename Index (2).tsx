// Update this page (the content is just a fallback if you fail to update the page)
import { Link } from "react-router-dom";
import { KodBankLogo } from "@/components/KodBankLogo";

const Index = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background">
      <div className="text-center">
        <KodBankLogo size="lg" />
        <p className="text-muted-foreground mt-4">Redirecting...</p>
        <Link to="/register" className="text-primary underline mt-2 block">Go to Register</Link>
      </div>
    </div>
  );
};

export default Index;
