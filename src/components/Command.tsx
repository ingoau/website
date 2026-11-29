import { Command as Cmdk } from "cmdk";

export default function Command() {
  return (
    <Cmdk.Dialog open>
      <Cmdk.Input />
      <Cmdk.List>
        <Cmdk.Item>a</Cmdk.Item>
      </Cmdk.List>
    </Cmdk.Dialog>
  );
}
