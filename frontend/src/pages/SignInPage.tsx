// src/pages/SignInPage.tsx

import AuthLayout from '../components/layouts/AuthLayout';
import SignInForm from '../components/forms/SignInForm';

const SignInPage = () => {
  return (
    <AuthLayout>
      <SignInForm />
    </AuthLayout>
  );
};

export default SignInPage;