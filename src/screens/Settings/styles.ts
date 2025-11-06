import {StyleSheet} from 'react-native';
import {COLORS, SPACING} from '../../constants';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  section: {
    marginTop: SPACING.md,
  },
  languageOption: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.md,
    borderRadius: 8,
    marginBottom: SPACING.xs,
    backgroundColor: COLORS.background,
  },
  selectedOption: {
    backgroundColor: COLORS.inputBackground,
    borderWidth: 1,
    borderColor: COLORS.primary,
  },
  checkmark: {
    marginLeft: SPACING.sm,
  },
});

