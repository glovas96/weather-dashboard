import { BrowserRouter, Switch, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from 'react-query';
import HomePage from '@/pages/HomePage';
import CityPage from '@/pages/CityPage';
import SearchPage from '@/pages/SearchPage';
import AppLayout from '@/layouts/AppLayout';
import { FavoritesProvider } from '@/contexts/FavoritesProvider';

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <FavoritesProvider>
        <BrowserRouter basename="/weather-dashboard">
          <AppLayout>
            <Switch>
              <Route exact path="/">
                <HomePage />
              </Route>
              <Route path="/city/:id">
                <CityPage />
              </Route>
              <Route path="/search">
                <SearchPage />
              </Route>
            </Switch>
          </AppLayout>
        </BrowserRouter>
      </FavoritesProvider>
    </QueryClientProvider>
  );
}

export default App;