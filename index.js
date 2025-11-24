/**
 * @format
 */

import { AppRegistry, LogBox } from "react-native";
import App from "./App";
import { name as appName } from "./app.json";
import { FlatList, Text, TextInput, ScrollView } from "react-native";

Text.defaultProps = Text.defaultProps || {};
// Text.defaultProps.style = { fontFamily: "Poppins-Thin" };

Text.defaultProps.allowFontScaling = false;
TextInput.defaultProps = TextInput.defaultProps || {};
TextInput.defaultProps.allowFontScaling = false;
FlatList.defaultProps = FlatList.defaultProps || {};
FlatList.defaultProps.showsVerticalScrollIndicator = false;
FlatList.defaultProps.showsHorizontalScrollIndicator = false;
ScrollView.defaultProps = ScrollView.defaultProps || {};
ScrollView.defaultProps.showsVerticalScrollIndicator = false;
ScrollView.defaultProps.showsHorizontalScrollIndicator = false;
LogBox.ignoreLogs(["Warning: ..."]);
LogBox.ignoreAllLogs();

AppRegistry.registerComponent(appName, () => App);
