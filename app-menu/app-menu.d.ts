import type { HTMLAttributes, Ref } from "react";

declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      "app-menu": HTMLAttributes<HTMLElement> & {
        ref?: Ref<HTMLElement>;
        /** The app it is in. */
        current: string;
        /** Leaves the space bar to the app while the menu is closed. */
        "free-space"?: boolean;
      };
    }
  }
}
