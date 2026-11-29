import DocumentTitle from '@components/DocumentTitle';
import { CustomerProfile } from '@features/customer';

function CustomerDetails() {
  return (
    <div>
      <DocumentTitle documentTitle="Customer Details" title="Customer Details" />
      <CustomerProfile />
    </div>
  );
}

export default CustomerDetails;
