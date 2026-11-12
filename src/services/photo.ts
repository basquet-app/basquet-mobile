import { useQueryClient } from "@tanstack/react-query";
import { ImageManipulator, SaveFormat } from "expo-image-manipulator";
import * as ImagePicker from "expo-image-picker";
import { api } from "@/api/client";

const SIZE = 256;

// Opens the photo library with a square crop, then shrinks the pick to a 256px JPEG (about 20 KB) on the phone.
// Returns null if they backed out. The system picker needs no photo-library permission, and the original never leaves the device.
async function pickSquarePhoto(): Promise<string | null> {
  const picked = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ["images"], allowsEditing: true, aspect: [1, 1], quality: 1 });
  const uri = picked.canceled ? undefined : picked.assets[0]?.uri;
  if (!uri) return null;
  const image = await ImageManipulator.manipulate(uri).resize({ width: SIZE, height: SIZE }).renderAsync();
  const saved = await image.saveAsync({ format: SaveFormat.JPEG, compress: 0.85, base64: true });
  return saved.base64 ? `data:image/jpeg;base64,${saved.base64}` : null;
}

// Pick, upload, and refresh everything that shows your photo. Resolves to whether a photo was chosen.
export function useChangePhoto() {
  const client = useQueryClient();
  return async () => {
    const image = await pickSquarePhoto();
    if (!image) return false;
    await api("/me/avatar", { method: "PUT", body: { image } });
    await client.invalidateQueries({ queryKey: ["me"] });
    return true;
  };
}
