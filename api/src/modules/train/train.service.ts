import { trainCollection, type Train } from './train.model.ts';

type TrainSeed = Omit<Train, '_id' | 'createdAt' | 'updatedAt'>;

const loadAllTrains = async (): Promise<Train[]> => {
  const cursor = trainCollection.find();
  return cursor.toArray();
};

export default {
  loadAllTrains,
};
