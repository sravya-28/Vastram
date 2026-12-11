import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { catalogService } from '../../services/catalogService';
import { SectionTitle } from '../common/SectionTitle';
import { ProductCard } from '../common/ProductCard';
import { Reveal } from '../common/Reveal';

export function SignatureSareesSection() {
  const signatureSarees = catalogService.getSignatureProducts();

  return (
    <section className="py-20 sm:py-28 bg-[#F5EFE5]">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <SectionTitle
            eyebrow="House Highlights"
            title="SIGNATURE SAREES"
            subtitle="Editorial handwoven highlights uniting Kanjivaram temple borders, Banarasi brocades, Chanderi sheers, and fine cottons."
          />
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 self-start md:self-auto text-xs uppercase tracking-[0.2em] text-[#291817] border-b border-[#C5A36B] pb-1.5 hover:text-[#C5A36B]"
          >
            <span>Shop Full Catalog</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14">
          {signatureSarees.map((product, idx) => (
            <Reveal key={product.id} delay={(idx % 3) * 0.06}>
              <ProductCard product={product} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
