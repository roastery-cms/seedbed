# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.1.0] - 07/06/2026

Initial release of `@roastery/pantry` — shared use cases, DTOs, factories, and
domain abstractions for the Roastery CMS ecosystem.

### Added

#### Application

- **`FindEntityByTypeUseCase`** — Use case that resolves a single entity by UUID or slug, auto-detecting the identifier type and delegating to the matching repository lookup.
- **`FindManyEntitiesUseCase`** — Use case that fetches a paginated collection of entities.
- **`CreateEntityUseCase`** — Use case that creates a new entity from validated input.
- **`CreateSluggedEntityUseCase`** — Use case that creates a new entity, enforcing slug uniqueness before persistence.
- **`UpdateEntityUseCase`** — Use case that resolves an entity by UUID or slug and applies a partial set of field updates through `EntityUpdater`.
- **`DeleteEntityUseCase`** — Use case that deletes an entity resolved by UUID or slug, delegating resolution to `FindEntityByTypeUseCase`.
- **`detectEntry`** — Utility that classifies a string identifier as either `"UUID"` or `"SLUG"`.
- **`getNumberOfPages`** — Utility that computes the number of pages for a collection, defaulting to `MAX_ITEMS_PER_QUERY` items per page.

#### Domain

- **`SlugUniquenessCheckerService`** — Domain service that checks whether a slug is still available (not yet taken by an existing entity).
- **`ICanCreate`** — Repository contract for creating an entity.
- **`ICanFind`** — Repository contract for finding a single entity by UUID.
- **`ICanFindBy`** — Repository contract for finding a single entity by a given field, such as a slug.
- **`ICanFindMany`** — Repository contract for finding a paginated collection of entities.
- **`ICanFindManyByIds`** — Repository contract for finding multiple entities by a set of UUIDs.
- **`ICanUpdate`** — Repository contract for updating an existing entity.
- **`ICanDelete`** — Repository contract for deleting an entity.
- **`ICanCount`** — Repository contract for counting entities.
- **`IEntityReader`** — Aggregate read contract composing the read-side repository capabilities.
- **`IEntityWriter`** — Aggregate write contract composing the write-side repository capabilities.
- **`IEntityRepository`** — Aggregate contract combining `IEntityReader` and `IEntityWriter` into a full repository surface.
- **`EntityFactory`** — Type describing a factory that produces domain entities.

#### Infra

- **`makeCreateEntityUseCase`** — Factory that assembles a `CreateEntityUseCase` with its dependencies.
- **`makeCreateSluggedEntityUseCase`** — Factory that assembles a `CreateSluggedEntityUseCase` with its dependencies.
- **`makeFindEntityByTypeUseCase`** — Factory that assembles a `FindEntityByTypeUseCase` with its dependencies.
- **`makeFindManyEntitiesUseCase`** — Factory that assembles a `FindManyEntitiesUseCase` with its dependencies.
- **`makeUpdateEntityUseCase`** — Factory that assembles an `UpdateEntityUseCase` with its dependencies.
- **`makeDeleteEntityUseCase`** — Factory that assembles a `DeleteEntityUseCase` with its dependencies.
- **`makeSlugUniquenessCheckerService`** — Factory that assembles a `SlugUniquenessCheckerService` with its dependencies.

#### Presentation

- **`baristaResponse`** — Builds the HTTP-status-to-schema response map for Barista route handlers, merging explicit response schemas with auto-generated error schemas for the exceptions a route may raise.
- **`generateExceptionDTO`** — Factory for the standard exception-response payload schema (`message`, `name`, `source`, `layer`).
- **`IdOrSlugDTO`** — Schema-validated DTO accepting a resource identifier as either a UUID or a slug.
- **`PaginationDTO`** — Schema-validated pagination DTO with a 1-based `page` field (minimum `1`, default `1`).

#### Shared types

- **`ValueTypes`** — Discriminates between `"UUID"` and `"SLUG"` identifiers.
- **`EntryActions`** — Maps each entry kind to a handler producing a value.
- **`ICountItems`** — Aggregated counters (`totalPages`, `count`) returned by paginated count queries.

#### Constants

- **`MAX_ITEMS_PER_QUERY`** — Default maximum number of items returned per paginated query (`14`).
- **`CACHE_EXPIRATION_TIME`** — Cache TTL presets in seconds (`SAFE`, `LOW_UPDATES`, `HIGH_UPDATES`).

#### Tooling

- Full TSDoc across the public API, shipped in the generated `.d.ts` and surfaced on editor hover.
- Multi-format build (ESM + CJS + `.d.ts`) via tsup, exposed through per-module subpath exports.
