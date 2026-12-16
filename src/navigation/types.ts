import type { NativeStackNavigationProp, NativeStackScreenProps } from '@react-navigation/native-stack';

import type { ExerciseId } from '../interview/types';

export type RootStackParamList = {
  Dashboard: undefined;
  ExerciseBrief: { exerciseId: ExerciseId };
  Workspace: { exerciseId: ExerciseId };
  Solution: { exerciseId: ExerciseId };
  /** Product details used by the reference solution of the Product Listing task. */
  ProductDetails: { productId: number };
  /** Product details screen YOU build while attempting the Product Listing task. */
  StarterProductDetails: { productId: number };
  Profile: undefined;
};

export type RootScreenProps<RouteName extends keyof RootStackParamList> = NativeStackScreenProps<
  RootStackParamList,
  RouteName
>;

export type RootNavigation = NativeStackNavigationProp<RootStackParamList>;
