"use client";

import React from "react";
import { useSearchParams } from "next/navigation";
import { InquiryForm } from "@/components/forms/InquiryForm";

const ALLOWED_INTERESTS = new Set([
  "Residential Project Inquiry",
  "Commercial & Retail Space",
  "Site Visit / Sample Flat Tour",
  "Land / Joint Development",
  "Corporate & Institutional Allocation",
  "Corporate & Bulk Allocation",
]);

export function ContactInquiryWrapper() {
  const searchParams = useSearchParams();
  const rawInterest = searchParams.get("interest") ?? "";
  const locality = searchParams.get("locality") ?? "";
  const propertyType = searchParams.get("propertyType") ?? "";

  const defaultInterest = ALLOWED_INTERESTS.has(rawInterest)
    ? rawInterest
    : "Residential Project Inquiry";

  const isJointDev = defaultInterest === "Land / Joint Development";
  const isSiteVisit = defaultInterest === "Site Visit / Sample Flat Tour";

  const messageParts: string[] = [];
  if (propertyType) messageParts.push(`Parcel / Project Type: ${propertyType}`);
  if (locality && locality !== "all") messageParts.push(`Locality: ${locality}`);
  const defaultMessage =
    messageParts.length > 0
      ? isJointDev
        ? `Sharing a land or joint-development proposal with SUNFLORA GROUP (${messageParts.join(", ")}).`
        : `Requesting SUNFLORA GROUP project details & floor plans (${messageParts.join(", ")}).`
      : "";

  return (
    <InquiryForm
      showVisitDate
      defaultInterest={defaultInterest}
      defaultMessage={defaultMessage}
      title={
        isJointDev
          ? "Propose Land or Joint Development"
          : isSiteVisit
          ? "Schedule a Project Site Visit"
          : "Send a Project Inquiry"
      }
    />
  );
}
