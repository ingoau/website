import { useStore } from "@nanostores/react";
import { Command } from "cmdk";
import { isSearchOpen } from "../lib/state";

export default function Search() {
  const $isSearchOpen = useStore(isSearchOpen);

  return (
    <Command.Dialog
      open={$isSearchOpen}
      onOpenChange={isSearchOpen.set}
      overlayClassName="fixed inset-0 z-50 bg-ctp-crust/70"
      contentClassName="fixed left-1/2 top-24 -translate-x-1/2 bg-ctp-base border border-b-0 min-w-md z-100"
      className="flex flex-col"
    >
      <Command.Input className="border-b outline-0 p-2" />
      <Command.List>
        <Command.Item className="p-2 border-b">a</Command.Item>
      </Command.List>
    </Command.Dialog>
  );
}
