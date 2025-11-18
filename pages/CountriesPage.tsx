import React, { useState, useMemo } from 'react';
import type { Country } from '../types';

const countryData: Country[] = [
    { name: 'Afghanistan', code: 'AF', region: 'APJ' },
    { name: 'Åland Islands', code: 'AX', region: 'EMEA' },
    { name: 'Albania', code: 'AL', region: 'EMEA' },
    { name: 'Algeria', code: 'DZ', region: 'EMEA' },
    { name: 'American Samoa', code: 'AS', region: 'APJ' },
    { name: 'Andorra', code: 'AD', region: 'EMEA' },
    { name: 'Angola', code: 'AO', region: 'EMEA' },
    { name: 'Anguilla', code: 'AI', region: 'AMS' },
    { name: 'Antarctica', code: 'AQ', region: 'AMS' },
    { name: 'Antigua and Barbuda', code: 'AG', region: 'AMS' },
    { name: 'Argentina', code: 'AR', region: 'AMS' },
    { name: 'Armenia', code: 'AM', region: 'EMEA' },
    { name: 'Aruba', code: 'AW', region: 'AMS' },
    { name: 'Australia', code: 'AU', region: 'APJ' },
    { name: 'Austria', code: 'AT', region: 'EMEA' },
    { name: 'Azerbaijan', code: 'AZ', region: 'EMEA' },
    { name: 'Bahamas', code: 'BS', region: 'AMS' },
    { name: 'Bahrain', code: 'BH', region: 'EMEA' },
    { name: 'Bangladesh', code: 'BD', region: 'APJ' },
    { name: 'Barbados', code: 'BB', region: 'AMS' },
    { name: 'Belarus', code: 'BY', region: 'EMEA' },
    { name: 'Belgium', code: 'BE', region: 'EMEA' },
    { name: 'Belize', code: 'BZ', region: 'AMS' },
    { name: 'Benin', code: 'BJ', region: 'EMEA' },
    { name: 'Bermuda', code: 'BM', region: 'AMS' },
    { name: 'Bhutan', code: 'BT', region: 'APJ' },
    { name: 'Bolivia', code: 'BO', region: 'AMS' },
    { name: 'Bosnia and Herzegovina', code: 'BA', region: 'EMEA' },
    { name: 'Botswana', code: 'BW', region: 'EMEA' },
    { name: 'Brazil', code: 'BR', region: 'AMS' },
    { name: 'Brunei Darussalam', code: 'BN', region: 'APJ' },
    { name: 'Bulgaria', code: 'BG', region: 'EMEA' },
    { name: 'Burkina Faso', code: 'BF', region: 'EMEA' },
    { name: 'Burundi', code: 'BI', region: 'EMEA' },
    { name: 'Cambodia', code: 'KH', region: 'APJ' },
    { name: 'Cameroon', code: 'CM', region: 'EMEA' },
    { name: 'Canada', code: 'CA', region: 'AMS' },
    { name: 'Cape Verde', code: 'CV', region: 'EMEA' },
    { name: 'Cayman Islands', code: 'KY', region: 'AMS' },
    { name: 'Central African Republic', code: 'CF', region: 'EMEA' },
    { name: 'Chad', code: 'TD', region: 'EMEA' },
    { name: 'Chile', code: 'CL', region: 'AMS' },
    { name: 'China', code: 'CN', region: 'APJ' },
    { name: 'Colombia', code: 'CO', region: 'AMS' },
    { name: 'Comoros', code: 'KM', region: 'EMEA' },
    { name: 'Congo', code: 'CG', region: 'EMEA' },
    { name: 'Congo, DRC', code: 'CD', region: 'EMEA' },
    { name: 'Cook Islands', code: 'CK', region: 'APJ' },
    { name: 'Costa Rica', code: 'CR', region: 'AMS' },
    { name: 'Côte d\'Ivoire', code: 'CI', region: 'EMEA' },
    { name: 'Croatia', code: 'HR', region: 'EMEA' },
    { name: 'Cuba', code: 'CU', region: 'AMS' },
    { name: 'Cyprus', code: 'CY', region: 'EMEA' },
    { name: 'Czech Republic', code: 'CZ', region: 'EMEA' },
    { name: 'Denmark', code: 'DK', region: 'EMEA' },
    { name: 'Djibouti', code: 'DJ', region: 'EMEA' },
    { name: 'Dominica', code: 'DM', region: 'AMS' },
    { name: 'Dominican Republic', code: 'DO', region: 'AMS' },
    { name: 'Ecuador', code: 'EC', region: 'AMS' },
    { name: 'Egypt', code: 'EG', region: 'EMEA' },
    { name: 'El Salvador', code: 'SV', region: 'AMS' },
    { name: 'Equatorial Guinea', code: 'GQ', region: 'EMEA' },
    { name: 'Eritrea', code: 'ER', region: 'EMEA' },
    { name: 'Estonia', code: 'EE', region: 'EMEA' },
    { name: 'Ethiopia', code: 'ET', region: 'EMEA' },
    { name: 'Falkland Islands (Malvinas)', code: 'FK', region: 'AMS' },
    { name: 'Faroe Islands', code: 'FO', region: 'EMEA' },
    { name: 'Fiji', code: 'FJ', region: 'APJ' },
    { name: 'Finland', code: 'FI', region: 'EMEA' },
    { name: 'France', code: 'FR', region: 'EMEA' },
    { name: 'Gabon', code: 'GA', region: 'EMEA' },
    { name: 'Gambia', code: 'GM', region: 'EMEA' },
    { name: 'Georgia', code: 'GE', region: 'EMEA' },
    { name: 'Germany', code: 'DE', region: 'EMEA' },
    { name: 'Ghana', code: 'GH', region: 'EMEA' },
    { name: 'Gibraltar', code: 'GI', region: 'EMEA' },
    { name: 'Greece', code: 'GR', region: 'EMEA' },
    { name: 'Greenland', code: 'GL', region: 'AMS' },
    { name: 'Grenada', code: 'GD', region: 'AMS' },
    { name: 'Guatemala', code: 'GT', region: 'AMS' },
    { name: 'Guinea', code: 'GN', region: 'EMEA' },
    { name: 'Guinea-Bissau', code: 'GW', region: 'EMEA' },
    { name: 'Guyana', code: 'GY', region: 'AMS' },
    { name: 'Haiti', code: 'HT', region: 'AMS' },
    { name: 'Honduras', code: 'HN', region: 'AMS' },
    { name: 'Hong Kong', code: 'HK', region: 'APJ' },
    { name: 'Hungary', code: 'HU', region: 'EMEA' },
    { name: 'Iceland', code: 'IS', region: 'EMEA' },
    { name: 'India', code: 'IN', region: 'APJ' },
    { name: 'Indonesia', code: 'ID', region: 'APJ' },
    { name: 'Iran', code: 'IR', region: 'EMEA' },
    { name: 'Iraq', code: 'IQ', region: 'EMEA' },
    { name: 'Ireland', code: 'IE', region: 'EMEA' },
    { name: 'Israel', code: 'IL', region: 'EMEA' },
    { name: 'Italy', code: 'IT', region: 'EMEA' },
    { name: 'Jamaica', code: 'JM', region: 'AMS' },
    { name: 'Japan', code: 'JP', region: 'APJ' },
    { name: 'Jordan', code: 'JO', region: 'EMEA' },
    { name: 'Kazakhstan', code: 'KZ', region: 'APJ' },
    { name: 'Kenya', code: 'KE', region: 'EMEA' },
    { name: 'Kiribati', code: 'KI', region: 'APJ' },
    { name: 'Kuwait', code: 'KW', region: 'EMEA' },
    { name: 'Kyrgyzstan', code: 'KG', region: 'APJ' },
    { name: 'Laos', code: 'LA', region: 'APJ' },
    { name: 'Latvia', code: 'LV', region: 'EMEA' },
    { name: 'Lebanon', code: 'LB', region: 'EMEA' },
    { name: 'Lesotho', code: 'LS', region: 'EMEA' },
    { name: 'Liberia', code: 'LR', region: 'EMEA' },
    { name: 'Libya', code: 'LY', region: 'EMEA' },
    { name: 'Liechtenstein', code: 'LI', region: 'EMEA' },
    { name: 'Lithuania', code: 'LT', region: 'EMEA' },
    { name: 'Luxembourg', code: 'LU', region: 'EMEA' },
    { name: 'Macao', code: 'MO', region: 'APJ' },
    { name: 'Macedonia', code: 'MK', region: 'EMEA' },
    { name: 'Madagascar', code: 'MG', region: 'EMEA' },
    { name: 'Malawi', code: 'MW', region: 'EMEA' },
    { name: 'Malaysia', code: 'MY', region: 'APJ' },
    { name: 'Maldives', code: 'MV', region: 'APJ' },
    { name: 'Mali', code: 'ML', region: 'EMEA' },
    { name: 'Malta', code: 'MT', region: 'EMEA' },
    { name: 'Marshall Islands', code: 'MH', region: 'APJ' },
    { name: 'Mauritania', code: 'MR', region: 'EMEA' },
    { name: 'Mauritius', code: 'MU', region: 'EMEA' },
    { name: 'Mexico', code: 'MX', region: 'AMS' },
    { name: 'Micronesia', code: 'FM', region: 'APJ' },
    { name: 'Moldova', code: 'MD', region: 'EMEA' },
    { name: 'Monaco', code: 'MC', region: 'EMEA' },
    { name: 'Mongolia', code: 'MN', region: 'APJ' },
    { name: 'Montenegro', code: 'ME', region: 'EMEA' },
    { name: 'Morocco', code: 'MA', region: 'EMEA' },
    { name: 'Mozambique', code: 'MZ', region: 'EMEA' },
    { name: 'Myanmar', code: 'MM', region: 'APJ' },
    { name: 'Namibia', code: 'NA', region: 'EMEA' },
    { name: 'Nauru', code: 'NR', region: 'APJ' },
    { name: 'Nepal', code: 'NP', region: 'APJ' },
    { name: 'Netherlands', code: 'NL', region: 'EMEA' },
    { name: 'New Zealand', code: 'NZ', region: 'APJ' },
    { name: 'Nicaragua', code: 'NI', region: 'AMS' },
    { name: 'Niger', code: 'NE', region: 'EMEA' },
    { name: 'Nigeria', code: 'NG', region: 'EMEA' },
    { name: 'North Korea', code: 'KP', region: 'APJ' },
    { name: 'Norway', code: 'NO', region: 'EMEA' },
    { name: 'Oman', code: 'OM', region: 'EMEA' },
    { name: 'Pakistan', code: 'PK', region: 'APJ' },
    { name: 'Palau', code: 'PW', region: 'APJ' },
    { name: 'Palestine, State of', code: 'PS', region: 'EMEA' },
    { name: 'Panama', code: 'PA', region: 'AMS' },
    { name: 'Papua New Guinea', code: 'PG', region: 'APJ' },
    { name: 'Paraguay', code: 'PY', region: 'AMS' },
    { name: 'Peru', code: 'PE', region: 'AMS' },
    { name: 'Philippines', code: 'PH', region: 'APJ' },
    { name: 'Poland', code: 'PL', region: 'EMEA' },
    { name: 'Portugal', code: 'PT', region: 'EMEA' },
    { name: 'Puerto Rico', code: 'PR', region: 'AMS' },
    { name: 'Qatar', code: 'QA', region: 'EMEA' },
    { name: 'Romania', code: 'RO', region: 'EMEA' },
    { name: 'Russian Federation', code: 'RU', region: 'EMEA' },
    { name: 'Rwanda', code: 'RW', region: 'EMEA' },
    { name: 'Saint Kitts and Nevis', code: 'KN', region: 'AMS' },
    { name: 'Saint Lucia', code: 'LC', region: 'AMS' },
    { name: 'Samoa', code: 'WS', region: 'APJ' },
    { name: 'San Marino', code: 'SM', region: 'EMEA' },
    { name: 'Sao Tome and Principe', code: 'ST', region: 'EMEA' },
    { name: 'Saudi Arabia', code: 'SA', region: 'EMEA' },
    { name: 'Senegal', code: 'SN', region: 'EMEA' },
    { name: 'Serbia', code: 'RS', region: 'EMEA' },
    { name: 'Seychelles', code: 'SC', region: 'EMEA' },
    { name: 'Sierra Leone', code: 'SL', region: 'EMEA' },
    { name: 'Singapore', code: 'SG', region: 'APJ' },
    { name: 'Slovakia', code: 'SK', region: 'EMEA' },
    { name: 'Slovenia', code: 'SI', region: 'EMEA' },
    { name: 'Solomon Islands', code: 'SB', region: 'APJ' },
    { name: 'Somalia', code: 'SO', region: 'EMEA' },
    { name: 'South Africa', code: 'ZA', region: 'EMEA' },
    { name: 'South Korea', code: 'KR', region: 'APJ' },
    { name: 'South Sudan', code: 'SS', region: 'EMEA' },
    { name: 'Spain', code: 'ES', region: 'EMEA' },
    { name: 'Sri Lanka', code: 'LK', region: 'APJ' },
    { name: 'Sudan', code: 'SD', region: 'EMEA' },
    { name: 'Suriname', code: 'SR', region: 'AMS' },
    { name: 'Swaziland', code: 'SZ', region: 'EMEA' },
    { name: 'Sweden', code: 'SE', region: 'EMEA' },
    { name: 'Switzerland', code: 'CH', region: 'EMEA' },
    { name: 'Syrian Arab Republic', code: 'SY', region: 'EMEA' },
    { name: 'Taiwan', code: 'TW', region: 'APJ' },
    { name: 'Tajikistan', code: 'TJ', region: 'APJ' },
    { name: 'Tanzania', code: 'TZ', region: 'EMEA' },
    { name: 'Thailand', code: 'TH', region: 'APJ' },
    { name: 'Timor-Leste', code: 'TL', region: 'APJ' },
    { name: 'Togo', code: 'TG', region: 'EMEA' },
    { name: 'Tonga', code: 'TO', region: 'APJ' },
    { name: 'Trinidad and Tobago', code: 'TT', region: 'AMS' },
    { name: 'Tunisia', code: 'TN', region: 'EMEA' },
    { name: 'Turkey', code: 'TR', region: 'EMEA' },
    { name: 'Turkmenistan', code: 'TM', region: 'APJ' },
    { name: 'Tuvalu', code: 'TV', region: 'APJ' },
    { name: 'Uganda', code: 'UG', region: 'EMEA' },
    { name: 'Ukraine', code: 'UA', region: 'EMEA' },
    { name: 'United Arab Emirates', code: 'AE', region: 'EMEA' },
    { name: 'United Kingdom', code: 'GB', region: 'EMEA' },
    { name: 'America', code: 'US', region: 'AMS' },
    { name: 'Uruguay', code: 'UY', region: 'AMS' },
    { name: 'Uzbekistan', code: 'UZ', region: 'APJ' },
    { name: 'Vanuatu', code: 'VU', region: 'APJ' },
    { name: 'Venezuela', code: 'VE', region: 'AMS' },
    { name: 'Viet Nam', code: 'VN', region: 'APJ' },
    { name: 'Yemen', code: 'YE', region: 'EMEA' },
    { name: 'Zambia', code: 'ZM', region: 'EMEA' },
    { name: 'Zimbabwe', code: 'ZW', region: 'EMEA' },
];


const CountriesPage: React.FC = () => {
    const [searchTerm, setSearchTerm] = useState('');

    const filteredCountries = useMemo(() => {
        const lowercasedTerm = searchTerm.toLowerCase().trim();
        if (!lowercasedTerm) {
            return [];
        }
        return countryData.filter(country => 
            country.code.toLowerCase() === lowercasedTerm
        );
    }, [searchTerm]);

    return (
        <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-md border border-slate-200">
            <h1 className="text-3xl font-bold text-slate-800 mb-2">Country Information</h1>
            <p className="text-md text-slate-600 mb-6">Search for a country by its 2-digit code to see its name and region.</p>
            
            <div className="mb-6">
                <input 
                    type="text"
                    placeholder="Search by country code (e.g., US)..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full max-w-lg px-4 py-2 border border-slate-300 rounded-lg shadow-sm focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition"
                    aria-label="Search countries"
                />
            </div>

            <div className="mt-6 space-y-3">
                {searchTerm.trim().length > 0 ? (
                    filteredCountries.length > 0 ? (
                        filteredCountries.map(country => (
                            <div key={country.code} className="bg-slate-50 p-4 rounded-lg border border-slate-200">
                               <p className="text-md text-slate-800">
                                    <span className="font-semibold">{country.name}</span> ({country.code}) is in the <span className="font-semibold">{country.region}</span> region.
                                </p>
                            </div>
                        ))
                    ) : (
                        <div className="text-center py-10 text-slate-500 rounded-lg bg-slate-50/70 border border-slate-200">
                            <p className="font-medium">No country found for code "{searchTerm}".</p>
                            <p className="text-sm">Please check the code and try again.</p>
                        </div>
                    )
                ) : (
                    <div className="text-center py-10 text-slate-500 rounded-lg bg-slate-50/70 border border-slate-200">
                       <p className="font-medium">Please enter a 2-digit country code to begin searching.</p>
                       <p className="text-sm">For example: US, DE, JP</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default CountriesPage;