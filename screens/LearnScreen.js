// screens/LearnScreen.js
import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Platform,
  UIManager,
  LayoutAnimation,
} from 'react-native';

// Enable LayoutAnimation for Android
if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

const learnData = [
  {
    title: 'What is Personal Income Tax (PIT)?',
    content:
      'Personal Income Tax (PIT) is a direct tax imposed on the income of individuals. In Nigeria, this includes income from employment, business, trade, or profession. It is administered by the State Internal Revenue Service (SIRS) for residents of each state.',
  },
  {
    title: 'How does PAYE work?',
    content:
      'Pay-As-You-Earn (PAYE) is the method used to collect PIT from employees. Employers are required by law to deduct the correct amount of tax from their employees\' salaries at the time of payment and remit it to the relevant tax authority on a monthly basis.',
  },
  {
    title: 'What is the Consolidated Relief Allowance (CRA)?',
    content:
      'The Consolidated Relief Allowance (CRA) is a significant tax relief available to all individual taxpayers. It is calculated as the higher of ₦200,000 or 1% of gross income, plus 20% of the gross income. This allowance is deducted from your gross income before tax is calculated, reducing your taxable income.',
  },
  {
    title: 'What are Taxable Income Bands?',
    content:
      'After all reliefs are deducted, the remaining taxable income is taxed based on a graduated scale with different bands. The first ₦300,000 is taxed at 7%, the next ₦300,000 at 11%, and so on, up to a maximum rate of 24% for income above ₦3,200,000.',
  },
  {
    title: 'What other reliefs are available?',
    content:
      'Besides the CRA, you can also claim relief for contributions to an approved Pension Fund, National Health Insurance Scheme (NHIS), National Housing Fund (NHF), and premiums paid on a Life Insurance policy for yourself or your spouse.',
  },
];

const AccordionItem = ({ title, content, isOpen, onPress }) => {
  return (
    <View style={styles.accordionItem}>
      <TouchableOpacity style={styles.accordionHeader} onPress={onPress}>
        <Text style={styles.accordionTitle}>{title}</Text>
        <Text style={styles.accordionIcon}>{isOpen ? '−' : '+'}</Text>
      </TouchableOpacity>
      {isOpen && (
        <View style={styles.accordionContent}>
          <Text style={styles.accordionText}>{content}</Text>
        </View>
      )}
    </View>
  );
};

const LearnScreen = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const handleAccordionPress = (index) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Learn About Taxes</Text>
      </View>
      {learnData.map((item, index) => (
        <AccordionItem
          key={index}
          title={item.title}
          content={item.content}
          isOpen={openIndex === index}
          onPress={() => handleAccordionPress(index)}
        />
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    paddingTop: Platform.OS === 'ios' ? 60 : 40,
    paddingBottom: 20,
    paddingHorizontal: 20,
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#005600',
  },
  accordionItem: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    marginHorizontal: 20,
    marginTop: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
    overflow: 'hidden',
  },
  accordionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
  },
  accordionTitle: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
    color: '#005600',
  },
  accordionIcon: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#008751',
    marginLeft: 10,
  },
  accordionContent: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  accordionText: {
    fontSize: 15,
    color: '#333',
    lineHeight: 22,
  },
});

export default LearnScreen;