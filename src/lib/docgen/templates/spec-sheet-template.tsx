import React from 'react';
import { Document, Page, Text, View, StyleSheet } from '@react-pdf/renderer';
import { ProductSpecSheet } from '@/types';

const styles = StyleSheet.create({
  page: {
    padding: 35,
    fontSize: 10,
    fontFamily: 'Helvetica',
    color: '#1e293b',
    backgroundColor: '#ffffff',
  },
  header: {
    borderBottomWidth: 2,
    borderBottomColor: '#059669',
    paddingBottom: 12,
    marginBottom: 20,
  },
  title: {
    fontSize: 18,
    fontFamily: 'Helvetica-Bold',
    color: '#065f46',
  },
  subtitle: {
    fontSize: 10,
    color: '#64748b',
    marginTop: 4,
  },
  metaContainer: {
    flexDirection: 'row',
    justify: 'space-between',
    marginBottom: 15,
    backgroundColor: '#f8fafc',
    padding: 10,
    borderRadius: 4,
  },
  metaColumn: {
    width: '48%',
  },
  label: {
    fontSize: 8,
    fontFamily: 'Helvetica-Bold',
    color: '#475569',
    textTransform: 'uppercase',
    marginBottom: 2,
  },
  value: {
    fontSize: 10,
    color: '#0f172a',
    marginBottom: 6,
  },
  section: {
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 12,
    fontFamily: 'Helvetica-Bold',
    color: '#0f172a',
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
    paddingBottom: 4,
    marginBottom: 8,
  },
  summaryText: {
    fontSize: 9,
    lineHeight: 1.4,
    color: '#334155',
    backgroundColor: '#f1f5f9',
    padding: 8,
    borderRadius: 4,
  },
  badge: {
    backgroundColor: '#ecfdf5',
    borderColor: '#10b981',
    borderWidth: 1,
    padding: 4,
    borderRadius: 3,
    marginBottom: 4,
  },
  badgeText: {
    fontSize: 9,
    color: '#047857',
    fontFamily: 'Helvetica-Bold',
  },
  bulletList: {
    marginLeft: 5,
  },
  bulletItem: {
    fontSize: 9,
    color: '#334155',
    marginBottom: 3,
  },
  footer: {
    position: 'absolute',
    bottom: 25,
    left: 35,
    right: 35,
    borderTopWidth: 1,
    borderTopColor: '#e2e8f0',
    paddingTop: 8,
    flexDirection: 'row',
    justify: 'space-between',
    fontSize: 8,
    color: '#94a3b8',
  },
});

export function SpecSheetPdfDocument({ data }: { data: ProductSpecSheet }) {
  return (
    <Document title={data.title} author={data.exporterName}>
      <Page size="A4" style={styles.page}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>EXPORT SPECIFICATION SHEET</Text>
          <Text style={styles.subtitle}>Sri Lanka Standards Institution (SLSI) & EDB Export Standard</Text>
        </View>

        {/* Overview Metadata */}
        <View style={styles.metaContainer}>
          <View style={styles.metaColumn}>
            <Text style={styles.label}>Product Title</Text>
            <Text style={styles.value}>{data.title.replace('Export Specification Sheet — ', '')}</Text>

            <Text style={styles.label}>Exporter Entity</Text>
            <Text style={styles.value}>{data.exporterName}</Text>

            <Text style={styles.label}>Product Category</Text>
            <Text style={styles.value}>{data.category}</Text>
          </View>

          <View style={styles.metaColumn}>
            <Text style={styles.label}>HS Tariff Code</Text>
            <Text style={styles.value}>{data.hsCode || 'Not Designated'}</Text>

            <Text style={styles.label}>Net Weight / Dimensions</Text>
            <Text style={styles.value}>{data.dimensionsAndWeight}</Text>

            <Text style={styles.label}>Document Date</Text>
            <Text style={styles.value}>{data.generatedAt}</Text>
          </View>
        </View>

        {/* Enhanced Summary */}
        {data.productSummary && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Product Trade Overview</Text>
            <Text style={styles.summaryText}>{data.productSummary}</Text>
          </View>
        )}

        {/* Materials & Composition */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Materials & Ingredients Composition</Text>
          <View style={styles.bulletList}>
            {data.materials.map((mat, index) => (
              <Text key={index} style={styles.bulletItem}>
                • {mat}
              </Text>
            ))}
          </View>
        </View>

        {/* Packaging Details */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Packaging & Storage Requirements</Text>
          <Text style={styles.value}>{data.packagingDetails}</Text>
        </View>

        {/* Compliance Certifications */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Compliance & Quality Approvals</Text>
          {data.complianceCertifications.map((cert, index) => (
            <View key={index} style={styles.badge}>
              <Text style={styles.badgeText}>✓ {cert}</Text>
            </View>
          ))}
        </View>

        {/* Footer */}
        <View style={styles.footer} fixed>
          <Text>ExportReady AI Copilot — Sri Lanka SME Trade Enablement</Text>
          <Text>Page 1 of 1</Text>
        </View>
      </Page>
    </Document>
  );
}
