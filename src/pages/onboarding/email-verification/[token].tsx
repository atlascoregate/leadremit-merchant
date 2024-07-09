import Loader from '@/components/loader';
import useAuthentication from '@/stores/useAuthentication';
import { notifyError, notifySuccess } from '@/util/utils';
import { useParams, useRouter } from 'next/navigation';
import React, { useEffect } from 'react';

const EmailVerificationPage = () => {
  const { verifyEmail } = useAuthentication();
  const params = useParams();
  const token = params?.token;
  const router = useRouter();
  const handleSubmit = async () => {
    try {
      const response = await verifyEmail(token);
      notifySuccess(response.message);
      router.push("/onboarding/sign-in");
    } catch (error) {
      notifyError((error as Error).message);
      router.push("/onboarding/sign-in");
    } finally {
    }
  };

  useEffect(() => {
    handleSubmit()
  }, [token]);

  return (
    <div>
      <Loader/>
    </div>
  );
};

export default EmailVerificationPage;
