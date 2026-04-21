// src/pages/account/DeleteAccount.jsx
import React from "react";
import PageWrapper from "../../components/ui/PageWrapper";

const DeleteAccount = () => {
  return (
    <PageWrapper
      title="Deactivate or Delete"
      description="Manage your account persistence."
    >
      <div className="space-y-6">
        <div className="p-5 border border-amber-200 bg-amber-50 rounded-xl">
          <h4 className="font-semibold text-amber-900 mb-1">
            Deactivate Account
          </h4>
          <p className="text-sm text-amber-700 mb-4">
            Deactivating your account is temporary. Your profile, photos,
            comments, and likes will be hidden until you reactivate it by
            logging back in.
          </p>
          <button className="px-5 py-2 bg-amber-100 text-amber-700 border border-amber-200 rounded-lg text-sm font-medium hover:bg-amber-200 transition">
            Deactivate Account
          </button>
        </div>

        <div className="p-5 border border-red-200 bg-red-50 rounded-xl">
          <h4 className="font-semibold text-red-900 mb-1">Delete Account</h4>
          <p className="text-sm text-red-700 mb-4">
            Deleting your account is permanent. When you delete your account,
            your profile, photos, videos, comments, likes and followers will be
            permanently removed.
          </p>
          <button className="px-5 py-2 bg-red-600 text-white rounded-lg text-sm font-medium hover:bg-red-700 transition shadow-sm">
            Permanently Delete Account
          </button>
        </div>
      </div>
    </PageWrapper>
  );
};

export default DeleteAccount;
