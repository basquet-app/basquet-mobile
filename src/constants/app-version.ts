import * as Application from "expo-application";

// "1.0.0 (20)": shown in Settings and sent with every request, so the server log says which build made a call.
export const APP_VERSION = `${Application.nativeApplicationVersion ?? "1.0.0"} (${Application.nativeBuildVersion ?? "dev"})`;
