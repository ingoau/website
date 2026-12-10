import { useStore } from "@nanostores/react";
import { Command } from "cmdk";
import { isSearchOpen } from "../lib/state";
import { menuItems } from "../lib/menu";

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
      <Command.Input
        className="border-b outline-0 p-2 px-3"
        placeholder="search..."
      />
      <Command.List>
        {menuItems.map((item) => (
          <Item key={item.href} href={item.href}>
            {item.title}
          </Item>
        ))}
      </Command.List>
    </Command.Dialog>
  );
}

function Item({
  ...props
}: React.ComponentProps<typeof Command.Item> & { href?: string }) {
  return (
    <Command.Item
      className="p-2 border-b aria-selected:bg-ctp-mauve aria-selected:text-ctp-base px-3"
      {...props}
      onSelect={(...args) => {
        if (props.onSelect) props.onSelect(...args);

        if (props.href) location.href = props.href;
      }}
    ></Command.Item>
  );
}
