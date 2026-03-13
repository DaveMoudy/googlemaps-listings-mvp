import SubmitForm from '@/components/SubmitForm';

export const metadata = {
  title: 'Submit a Listing | Listings Map',
  description: 'Submit a new business listing to be displayed on the map',
};

export default function SubmitPage() {
  return (
    <div className="max-w-xl mx-auto px-4 py-8 sm:py-12">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Submit a Listing</h1>
        <p className="text-sm text-gray-500 mt-2">
          Fill out the form below to submit a new business listing. An admin
          will review and approve it before it appears on the map.
        </p>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
        <SubmitForm />
      </div>
    </div>
  );
}
