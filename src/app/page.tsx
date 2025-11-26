import { Button } from "@/components/ui/button";
import { SignUpButton } from "@clerk/nextjs";
import Image from "next/image";

export default function Home() {
  return <div>
    <h1>Welcome to MediWise</h1>
    <SignUpButton>Sign Up</SignUpButton>
  </div>
}
