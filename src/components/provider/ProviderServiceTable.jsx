import ProviderServiceCard from './ProviderServiceCard';
export default function ProviderServiceTable({ services, ...actions }) {
  return <div className="space-y-4">{services.map((service) => <ProviderServiceCard key={service.id} service={service} {...actions}/>)}</div>;
}
