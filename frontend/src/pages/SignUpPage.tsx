// src/pages/SignUpPage.tsx

import AuthLayout from '../components/layouts/AuthLayout';
import SignUpForm from '../components/forms/SignUpForm';

const SignUpPage = () => {
  return (
    <AuthLayout>
      <SignUpForm />
    </AuthLayout>
  );
};

export default SignUpPage;