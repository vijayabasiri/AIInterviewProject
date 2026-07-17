"use client";

import { cloneElement } from "react";
import { useClerk, useAuth } from "@clerk/nextjs";

/**
 * Drop-in replacement for Clerk's <SignInButton mode="modal">.
 *
 * Clerk's SignInButton calls openSignIn() unconditionally on click. In
 * single-session mode that throws an (unhandled) rejection if a user is
 * already signed in — which can happen during the hydration window before
 * auth state resolves. This wrapper only opens the modal when signed out.
 */
export default function GuardedSignInButton({ children }) {
  const { openSignIn } = useClerk();
  const { isSignedIn } = useAuth();

  return cloneElement(children, {
    onClick: (e) => {
      children.props.onClick?.(e);
      if (!isSignedIn) openSignIn();
    },
  });
}
