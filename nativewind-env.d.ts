/* Definición de los tipos globales a usar de nativewind */
declare module "*.css" {}
import "react-native";

declare module "react-native" {
    interface TextProps {
        className?: string;
    }
    interface ViewProps {
        className?: string;
    }
    interface TouchableOpacityProps {
        className?: string;
    }
    interface TextInputProps {
        className?: string;
    }
    interface ViewProps {
        className?: string;
    }
    interface ImageProps {
        className?: string;
    }
    interface KeyboardAvoidingViewProps {
        className?: string;
    }
    interface ScrollViewProps {
        className?: string;
    }
    interface SafeAreaViewProps {
        className?: string;
    }
}