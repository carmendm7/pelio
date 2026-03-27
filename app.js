import { WebView } from 'react-native-webview';

export default function App() {
  return (
    <WebView 
      source={{ uri: 'https://github.io' }} 
      style={{ flex: 1 }}
    />
  );
}
