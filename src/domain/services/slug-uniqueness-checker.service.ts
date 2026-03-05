import type { ICanReadSlug } from "@/domain/types/repositories";
import type { IEntity } from "@roastery/beans/entity/types";
import type { t } from "@roastery/terroir";

export class SlugUniquenessCheckerService<
	SchemaType extends t.TSchema,
	EntityType extends IEntity<SchemaType>,
> {
	public constructor(
		private readonly reader: ICanReadSlug<SchemaType, EntityType>,
	) {}

	public async run(slug: string): Promise<boolean> {
		return !(await this.reader.findBySlug(slug));
	}
}
