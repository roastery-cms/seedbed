import type { ICanReadId, ICanReadSlug } from "@/domain/types/repositories";
import type { IEntity } from "@roastery/beans/entity/types";
import type { t } from "@roastery/terroir";
import type { EntryActions } from "../types";
import { detectEntry } from "@/application/utils";
import { ResourceNotFoundException } from "@roastery/terroir/exceptions/application";

export class FindEntityByTypeUseCase<
	SchemaType extends t.TSchema,
	EntityType extends IEntity<SchemaType>,
	RepositoryType extends ICanReadId<SchemaType, EntityType> &
		ICanReadSlug<SchemaType, EntityType>,
> {
	public constructor(private readonly repository: RepositoryType) {}

	public async run(id: string, sourceName: string): Promise<EntityType> {
		const actions: EntryActions<Promise<EntityType | null>> = {
			UUID: () => this.repository.findById(id),
			SLUG: () => this.repository.findBySlug(id),
		};

		const targetEntity = await actions[detectEntry(id)]();

		if (!targetEntity) throw new ResourceNotFoundException(sourceName);

		return targetEntity;
	}
}
