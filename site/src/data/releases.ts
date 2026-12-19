// One entry per Eolent release, newest first. The text follows the changelog
// of the .NET backend (https://github.com/eolent/eolent-dotnet/blob/main/CHANGELOG.md);
// the changelog is the source of truth. The npm packages and the Java backend
// carry the same version when they have it.
export type Release = { version: string; date: string; summary: string };

export const releases: Release[] = [
  { version: "0.2.0-alpha.13", date: "2026-12-19", summary: "An entity can belong to a person or to a department, and each person sees only their own rows, with departments in the identity module. People move to a new identity provider at their first sign-in, and an administrator can reset one person's sign-in. Outgoing mail has copies, blind copies and attachments, and inbound mail reaches a module's handler. The command line signs in to a Console and deploys an application (eolent login, eolent deploy). The files module can keep its content in an S3-compatible bucket." },
  { version: "0.2.0-alpha.12", date: "2026-12-17", summary: "An outside service's failure is one exception with four kinds, in the core kernel, so the code that decides what to do can catch it; the application layer may no longer use the HTTP package. Files on the records of an entity, mirrors of an outside service (natural keys, fields the server sets) and actions on a row from the command line, and every list exports to Excel with the names of linked records." },
  { version: "0.2.0-alpha.11", date: "2026-12-16", summary: "The kernel authenticates an application's outgoing calls (API key header, bearer token, basic), with the credential read from the tenant's settings for each call and sent only to the client's own address. A web project tells an open page that a new version was deployed." },
  { version: "0.2.0-alpha.10", date: "2026-12-15", summary: "One standard layout for list and record screens, in the platform modules and in the screens the generator writes, and a command that moves a web project to a new version. Records can be changed again behind the deployment kit's proxy; applications generated earlier need a small edit, described in the changelog. The old fixed-tenant setting is removed: replace it before you upgrade. The .NET and Java backends are released at this version on the same day." },
  { version: "0.2.0-alpha.9", date: "2026-12-13", summary: "A mail module for outgoing e-mail, a people directory for modules that route work to users, and eolent new --here in an existing repository. The generated AGENTS.md is smaller, which leaves room for your own rules. The Java backend (Kotlin and Spring Boot) follows at this version a day later, on 2026-12-14, after the .NET release." },
  { version: "0.2.0-alpha.8", date: "2026-12-11", summary: "A security fix for the Microsoft.Bcl.Cryptography dependency (upgrade from alpha.7 for this reason alone), secrets of records and a secret field type in the generators, allowed private networks for outgoing calls, and a report of tenants without an administrator." },
  { version: "0.2.0-alpha.7", date: "2026-12-09", summary: "Background jobs, settings with secrets, outgoing calls and webhooks, and a single-tenant template." },
  { version: "0.2.0-alpha.6", date: "2026-12-08", summary: "A single-tenant kernel, external groups and grants, and web commands that run @eolent/web." },
  { version: "0.2.0-alpha.5", date: "2026-12-04", summary: "An eolent.json file and formatting rules for generated code. The Java backend (Kotlin and Spring Boot) is released at this version too." },
  { version: "0.2.0-alpha.4", date: "2026-12-03", summary: "A reference identity provider per clone of an application." },
  { version: "0.2.0-alpha.3", date: "2026-12-02", summary: "The command line for agents, and an architecture checker without NetArchTest.Rules and Mono.Cecil." },
  { version: "0.2.0-alpha.2", date: "2026-12-02", summary: "The MCP server with NuGet's signature check, and supported transitive packages." },
  { version: "0.2.0-alpha.1", date: "2026-12-02", summary: "The kernel without the sales modules; the sales modules (Parties and Invoicing) leave the kernel." },
  { version: "0.1.0-alpha.2", date: "2026-12-02", summary: "Fixes the template package of alpha.1, which wrote folders named Dockerfile and Caddyfile instead of files. The sales modules (Parties and Invoicing) are no longer packed from the main repository." },
  { version: "0.1.0-alpha.1", date: "2026-12-01", summary: "The first public alpha, published on nuget.org and npm." },
];
