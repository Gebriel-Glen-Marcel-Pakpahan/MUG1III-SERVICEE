import { create } from "zustand";
import type { PackageId } from "@/lib/copy";

type BookingState = {
  packageId: PackageId;
  setPackageId: (id: PackageId) => void;
};

export const useBookingStore = create<BookingState>((set) => ({
  packageId: "combo",
  setPackageId: (packageId) => set({ packageId }),
}));

export function goToBooking(packageId?: PackageId) {
  if (packageId) useBookingStore.getState().setPackageId(packageId);
  const node = document.getElementById("booking");
  node?.scrollIntoView({ behavior: "smooth", block: "start" });
  window.setTimeout(() => {
    const name = document.getElementById("booking-name");
    name?.focus();
  }, 280);
}
