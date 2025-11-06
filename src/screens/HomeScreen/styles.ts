import {StyleSheet} from 'react-native';
import {COLORS, SPACING} from '../../constants';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.surface,

  },
  contentContainer:{
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    backgroundColor: COLORS.surface,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderLight,
    shadowColor: COLORS.shadow,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  headerLeft: {
    width: 80,
  },
  headerTitle: {
    flex: 1,
    textAlign: 'center',
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    width: 80,
    justifyContent: 'flex-end',
    gap: SPACING.sm,
  },
  iconButton: {
    padding: SPACING.xs,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cartIconContainer: {
    position: 'relative',
  },
  badge: {
    position: 'absolute',
    top: -8,
    right: -8,
    backgroundColor: COLORS.error,
    borderRadius: 10,
    // padding: 2,

    
    // minWidth: 20,
    width: 26,

    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 4,
    borderWidth: 2,
    borderColor: COLORS.surface,
  },
  listContent: {
    padding: SPACING.sm,
  },
  row: {
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.xs,
  },
  productWrapper: {
    flex: 1,
    marginHorizontal: SPACING.xs,
    maxWidth: '48%',
  },
  loadingContainer: {
    flex: 1,
  },
  loadingContent: {
    paddingBottom: SPACING.lg,
  },
  shimmerProductWrapper: {
    flex: 1,
    marginHorizontal: SPACING.xs,
    maxWidth: '48%',
  },
  shimmerCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: SPACING.md,
    shadowColor: COLORS.shadow,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  shimmerImage: {
    width: '100%',
  },
  shimmerContent: {
    padding: SPACING.sm,
  },
  shimmerTitle: {
    marginBottom: SPACING.xs,
  },
  shimmerDescription: {
    marginBottom: SPACING.xs,
  },
  shimmerFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: SPACING.xs,
  },
  shimmerRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.xs,
    paddingTop: SPACING.sm,
  },
});

