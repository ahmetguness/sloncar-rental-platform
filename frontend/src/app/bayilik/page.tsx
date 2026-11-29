/* eslint-disable react-refresh/only-export-components */
import { pageMetadata } from '../../utils/seo';
import { Layout } from '../../components/layout/Layout';
import { Franchise } from '../../_pages/Franchise';

export const metadata = pageMetadata('/bayilik', 'Araç Kiralama Bayilik Başvurusu',
  'Yaman Filo araç kiralama bayilik başvurusunu iletişim, lokasyon ve yatırım bilgilerinizle tamamlayın.',
);

export default function Page() {
  return (
    <Layout>
      <Franchise />
    </Layout>
  );
}
