import React, { type ReactElement } from 'react';
import { vi } from 'vitest';
import { render, type RenderOptions } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore, type Store } from '@reduxjs/toolkit';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import authReducer from '../features/auth/authSlice';
import settingsReducer from '../features/settings/settingsSlice';

vi.mock('../utils/storage', () => ({
    storage: {
        getToken: vi.fn(() => null),
        getUser: vi.fn(() => null),
        setUser: vi.fn(),
        removeAuth: vi.fn(),
    },
}));

// Create a custom render function that includes Redux, Router and React Query
interface ExtendedRenderOptions extends Omit<RenderOptions, 'queries'> {
    preloadedState?: { auth?: ReturnType<typeof authReducer> };
    store?: Store<{ auth: ReturnType<typeof authReducer> }>;
    queryClient?: QueryClient;
}

function renderWithProviders(
    ui: ReactElement,
    {
        preloadedState = {},
        store = configureStore({
            reducer: { auth: authReducer, settings: settingsReducer },
            preloadedState,
        }),
        queryClient = new QueryClient({
            defaultOptions: {
                queries: { retry: false },
            },
        }),
        ...renderOptions
    }: ExtendedRenderOptions = {}
) {
    function Wrapper({ children }: { children: React.ReactNode }): React.JSX.Element {
        return (
            <Provider store={store}>
                <QueryClientProvider client={queryClient}>
                    {children}
                </QueryClientProvider>
            </Provider>
        );
    }

    return { store, ...render(ui, { wrapper: Wrapper, ...renderOptions }) };
}

export * from '@testing-library/react';
export { renderWithProviders as render };
