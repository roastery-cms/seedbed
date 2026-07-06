/**
 * Contract for repositories that can report the total number of stored
 * entities.
 */
export interface ICanCount {
	/**
	 * Counts every stored entity.
	 *
	 * @returns A promise resolving to the total number of stored entities.
	 */
	count(): Promise<number>;
}
