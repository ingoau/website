import { useStore } from "@nanostores/react";
import { Command as Cmdk } from "cmdk";
import { isCommandOpen } from "../lib/state";

export default function Command() {
  const $isCommandOpen = useStore(isCommandOpen);

  return (
    <Cmdk.Dialog
      open={$isCommandOpen}
      onOpenChange={isCommandOpen.set}
      overlayClassName="fixed inset-0 z-50 bg-ctp-crust/70"
      contentClassName="fixed left-1/2 top-24 -translate-x-1/2 bg-ctp-base border border-b-0 min-w-md z-100"
      className="flex flex-col"
    >
      <Cmdk.Input className="border-b outline-0 p-2" />
      <Cmdk.List>
        <Cmdk.Item className="p-2 border-b">a</Cmdk.Item>
      </Cmdk.List>
    </Cmdk.Dialog>
  );
}
