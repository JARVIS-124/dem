export const PROVIDERS = {
  hubspot: {
    label: 'HubSpot CRM',
    type: 'crm',
    fields: [
      { name: 'company_name', label: 'Company Name', type: 'string' },
      { name: 'contact_name', label: 'Contact Name', type: 'string' },
      { name: 'contact_email', label: 'Contact Email', type: 'string' },
      { name: 'phone', label: 'Phone', type: 'string' },
      { name: 'deal_name', label: 'Deal Name', type: 'string' },
      { name: 'deal_value', label: 'Deal Value', type: 'number' },
      { name: 'deal_stage', label: 'Deal Stage', type: 'string' },
      { name: 'industry', label: 'Industry', type: 'string' },
      { name: 'city', label: 'City', type: 'string' },
      { name: 'notes', label: 'Notes', type: 'string' },
    ],
    sampleData: [
      { company_name: 'Acme Corp', contact_name: 'John Smith', contact_email: 'john@acme.com', phone: '+1-555-0101', deal_name: 'Enterprise License', deal_value: 45000, deal_stage: 'Closed Won', industry: 'Technology', city: 'San Francisco', notes: 'Annual contract' },
      { company_name: 'GlobalTech Inc', contact_name: 'Sarah Connor', contact_email: 'sarah@globaltech.io', phone: '+1-555-0102', deal_name: 'Premium Support', deal_value: 12000, deal_stage: 'Negotiation', industry: 'SaaS', city: 'Austin', notes: 'Needs custom onboarding' }
    ],
  },
  salesforce: {
    label: 'Salesforce',
    type: 'crm',
    fields: [
      { name: 'Account_Name', label: 'Account Name', type: 'string' },
      { name: 'Contact_First', label: 'First Name', type: 'string' },
      { name: 'Contact_Last', label: 'Last Name', type: 'string' },
      { name: 'Email', label: 'Email', type: 'string' }
    ],
    sampleData: [
      { Account_Name: 'TechStart LLC', Contact_First: 'Robert', Contact_Last: 'Johnson', Email: 'robert@techstart.com' }
    ],
  },
  quickbooks: {
    label: 'QuickBooks',
    type: 'invoicing',
    fields: [
      { name: 'CustomerName', label: 'Customer Name', type: 'string' },
      { name: 'Amount', label: 'Amount', type: 'number' }
    ],
    sampleData: [
      { CustomerName: 'Acme Corp', Amount: 45000 }
    ],
  },
  xero: {
    label: 'Xero',
    type: 'invoicing',
    fields: [
      { name: 'ContactName', label: 'Contact Name', type: 'string' },
      { name: 'Total', label: 'Total', type: 'number' }
    ],
    sampleData: [
      { ContactName: 'TechStart LLC', Total: 55000 }
    ],
  },
};

export function getProviderInfo(provider) {
  return PROVIDERS[provider] || null;
}

export function getProviderFields(provider) {
  const p = PROVIDERS[provider];
  return p ? p.fields : [];
}

export function getProviderSampleData(provider) {
  const p = PROVIDERS[provider];
  return p ? p.sampleData : [];
}

export function getAllProviders() {
  return Object.entries(PROVIDERS).map(([key, val]) => ({
    key,
    label: val.label,
    type: val.type,
    fieldCount: val.fields.length,
    recordCount: val.sampleData.length,
  }));
}
