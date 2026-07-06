import type { EntityDTO } from "@roastery/beans/entity/dtos";
import type { IEntity } from "@roastery/beans/entity/types";
import type { t } from "@roastery/terroir";

/**
 * A factory that builds a fully-formed domain entity from its create input.
 *
 * @typeParam EntityType - The entity produced by the factory.
 * @typeParam InputType - The shape of the create input the factory consumes
 * (typically a create DTO's static type), independent of the entity's own schema.
 *
 * @param data - The create input used to build the entity.
 * @param initialProperties - Optional base entity fields (`id`/`createdAt`/`updatedAt`)
 * to preserve instead of generating them, e.g. when rebuilding an already-persisted entity.
 * @returns The constructed entity.
 *
 * @example
 * ```ts
 * const createPost: EntityFactory<Post, t.Static<typeof CreatePostDTO>> = (data, initial) =>
 * 	new Post(data, initial);
 *
 * const post = createPost({ title: "Hello", slug: "hello" });
 * ```
 */
export type EntityFactory<EntityType extends IEntity<t.TSchema>, InputType> = (
	data: InputType,
	initialProperties?: EntityDTO,
) => EntityType;
