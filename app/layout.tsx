'use client';

import { Provider } from 'react-redux';
import "./globals.css";
import store from "./state/store";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={` bg-white`}
      >
        <Provider store={store}>
        {children}
        </Provider>
      </body>
    </html>
  );
}
