import { useNavigation } from "expo-router";

interface CallData {
    id: string;
    userImg: any;
    fullName: string;
    status: string;
    date: string;
}

const calls: React.FC = () => {
    const navigation = useNavigation<NavigationProps<any>>();
    const { dark } = useThemeColor();
}