import { pageMetadata } from '../../../utils/seo';
import { Layout } from '../../../components/layout/Layout';
import { KVKK } from '../../../_pages/KVKK';

export const metadata = {
  ...pageMetadata('/sozlesmeler/kvkk', 'KVKK Aydınlatma ve Açık Rıza Metni',
    'Yaman Filo’nun kişisel verilerin işlenmesine ilişkin KVKK aydınlatma ve açık rıza metnini okuyun.',
  ),
  robots: { index: false, follow: true },
};

export default function Page() {
  return (
    <Layout>
      <KVKK />
    </Layout>
  );
}
