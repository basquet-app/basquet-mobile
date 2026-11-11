import { act, renderHook } from "@testing-library/react-native";
import { createSetStore } from "@/lib/set-store";

describe("set store (follows and bookmarks kept in memory)", () => {
  it("toggles items in and out and says whether the item is now in", () => {
    const store = createSetStore(["a"]);
    expect(store.toggle("b")).toBe(true);
    expect(store.get()).toEqual(["a", "b"]);
    expect(store.toggle("a")).toBe(false);
    expect(store.get()).toEqual(["b"]);
  });

  it("re-renders every component reading it after a toggle", async () => {
    const store = createSetStore([]);
    const one = await renderHook(() => store.use());
    const two = await renderHook(() => store.use());
    await act(async () => {
      store.toggle("x");
    });
    expect(one.result.current).toEqual(["x"]);
    expect(two.result.current).toEqual(["x"]);
  });
});
