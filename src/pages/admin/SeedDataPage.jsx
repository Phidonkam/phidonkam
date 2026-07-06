import { useState } from 'react';
import toast from 'react-hot-toast';
import { seedCategories } from '../../data/categories';
import { seedLocations } from '../../data/locations';
import { seedMarketplaceBaseData } from '../../services/seedService';

export default function SeedDataPage() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  async function handleSeed() {
    setLoading(true);
    try {
      const response = await seedMarketplaceBaseData();
      setResult(response);
      toast.success('Marketplace data seeded');
    } catch (error) {
      toast.error(error.message || 'Failed to seed data');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_360px]">
      <section className="card p-5 sm:p-6">
        <p className="text-sm font-bold uppercase tracking-wide text-brand-700">Phase 3 Setup</p>
        <h2 className="mt-2 text-2xl font-black">Seed Categories, Locations and Sample Services</h2>
        <p className="mt-3 text-slate-600">
          This creates the base PHIDONKAM marketplace data in Firestore. Run this once after Firebase is configured.
        </p>

        <button className="btn-primary mt-6 w-full sm:w-auto" onClick={handleSeed} disabled={loading}>
          {loading ? 'Seeding data...' : 'Seed Marketplace Data'}
        </button>

        {result && (
          <div className="mt-5 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
            Seed completed: {result.categories} categories, {result.locations} locations, and {result.services || 0} services.
          </div>
        )}
      </section>

      <aside className="card p-5 sm:p-6">
        <h3 className="font-black">Included Data</h3>
        <p className="mt-2 text-sm text-slate-600">{seedCategories.length} service categories</p>
        <p className="text-sm text-slate-600">{seedLocations.length} Meghalaya locations</p>
        <p className="text-sm text-slate-600">8 sample published services</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {seedLocations.map((location) => (
            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700" key={location.id}>{location.name}</span>
          ))}
        </div>
      </aside>
    </div>
  );
}
