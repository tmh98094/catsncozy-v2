import React from 'react';
import { Helmet } from 'react-helmet-async';
import { SEO_CONFIG, generateLocalBusinessSchema } from '../seo';

interface SEOProps {
    title?: string;
    description?: string;
    image?: string;
    path?: string;
    type?: 'website' | 'article';
    structuredData?: object;
}

const SEO: React.FC<SEOProps> = ({
    title = SEO_CONFIG.pages.home.title,
    description = SEO_CONFIG.pages.home.description,
    image = SEO_CONFIG.defaultImage,
    path = '/',
    type = 'website',
    structuredData
}) => {
    const fullUrl = `${SEO_CONFIG.siteUrl}${path}`;
    const fullImageUrl = image.startsWith('http') ? image : `${SEO_CONFIG.siteUrl}${image}`;

    return (
        <Helmet>
            {/* Primary Meta Tags */}
            <title>{title}</title>
            <meta name="description" content={description} />
            <link rel="canonical" href={fullUrl} />

            {/* Open Graph / Facebook */}
            <meta property="og:type" content={type} />
            <meta property="og:url" content={fullUrl} />
            <meta property="og:title" content={title} />
            <meta property="og:description" content={description} />
            <meta property="og:image" content={fullImageUrl} />
            <meta property="og:site_name" content={SEO_CONFIG.siteName} />
            <meta property="og:locale" content="en_MY" />

            {/* Twitter */}
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:url" content={fullUrl} />
            <meta name="twitter:title" content={title} />
            <meta name="twitter:description" content={description} />
            <meta name="twitter:image" content={fullImageUrl} />

            {/* Additional SEO */}
            <meta name="robots" content="index, follow" />
            <meta name="googlebot" content="index, follow" />
            <meta name="geo.region" content="MY-07" />
            <meta name="geo.placename" content="Penang" />

            {/* Structured Data - Local Business (always included) */}
            <script type="application/ld+json">
                {JSON.stringify(generateLocalBusinessSchema())}
            </script>

            {/* Additional Structured Data (page-specific) */}
            {structuredData && (
                <script type="application/ld+json">
                    {JSON.stringify(structuredData)}
                </script>
            )}
        </Helmet>
    );
};

export default SEO;
