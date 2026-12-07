import { AuthLayout } from '@/components/auth-layout';
import { LoginForm } from '@/components/login-form';
import { Card, CardContent } from '@/components/ui/card';

export default function LoginPage() {
  return (
    <AuthLayout>
      <Card>
        <CardContent className="p-6">
          <LoginForm />
        </CardContent>
      </Card>
    </AuthLayout>
  );
}
