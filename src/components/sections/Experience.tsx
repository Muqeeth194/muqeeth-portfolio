import React from "react";

type ExperienceProps = {
  compact?: boolean;
};

const Experience = ({ compact = false }: ExperienceProps) => {
  const timeline: Array<
    | { year: string; title: string; desc: string }
    | { kind: "summary"; desc: string }
  > = [
    {
      year: "04/2026 - Present",
      title: "AI Engineer @ Prozech",
      desc: "Building LLM-powered support assistants and high-precision RAG platforms.",
    },
    {
      kind: "summary",
      desc: "Architected an LLM support assistant using Azure AI Foundry and LangGraph, cutting ticket resolution time by 35%. Developed a high-precision hybrid-search RAG platform that accelerated product knowledge retrieval for sales teams by 60%. Streamlined AI development by building a custom MCP server, replacing fragmented integrations and reducing feature build time by 66%. Currently deploying FastAPI services on Kubernetes with advanced observability via OpenTelemetry and Langfuse, serving 120,000+ monthly requests.",
    },
    {
      year: "09/2022 - 12/2024",
      title: "AI Engineer @ Accenture",
      desc: "Focused on multi-agent orchestration, RAG optimization, and AI observability.",
    },
    {
      kind: "summary",
      desc: "Designed multi-query RAG assistants on AWS Bedrock that improved retrieval times by 40%. Optimized inference costs by 60% through smart model routing and context compression. Built a robust LLM evaluation harness with a 600-question golden dataset, significantly reducing unsupported model responses. Orchestrated the deployment of 8+ microservices with LangSmith tracing to maintain 99.95% uptime and scaled semantic document-search platforms handling millions of records daily.",
    },
    {
      year: "09/2018 - 08/2022",
      title: "Software Development Engineer @ Accenture",
      desc: "Built scalable full-stack applications and high-performance event-driven systems.",
    },
    {
      kind: "summary",
      desc: "Engineered full-stack applications with React and Next.js, supporting 2,000+ concurrent users with 99.9% uptime. Architected real-time event streaming pipelines using Kafka and BullMQ that processed 5,000+ messages hourly. Improved API responsiveness by 50% via intelligent caching and database sharding, while implementing comprehensive test frameworks that achieved 80%+ coverage and slashed production defects.",
    },
  ];

  return (
    <section className={compact ? "" : "container mx-auto px-4 py-12"}>
      <header className="mb-6">
        <h2 className="text-2xl font-semibold">Work Experience</h2>
        <p className="text-muted-foreground mt-1">
          Prozech & Accenture — AI & Full‑stack Engineering (2018–Present)
        </p>
      </header>

      <div className="rounded-lg border bg-card text-card-foreground p-6 shadow-glow animate-fade-in">
        <ol className="relative">
          {timeline.map((item: any, idx) => {
            const isSummary = "kind" in item && item.kind === "summary";
            return (
              <li
                key={item.year ?? `summary-${idx}`}
                className="relative pl-8 pb-6 last:pb-0"
              >
                {!isSummary && (
                  <span className="absolute left-0 top-1.5 h-2.5 w-2.5 rounded-full bg-primary" />
                )}
                {idx !== timeline.length - 1 && (
                  <span
                    aria-hidden
                    className="absolute left-1 top-4 bottom-0 w-px bg-border"
                  />
                )}
                {!isSummary ? (
                  <>
                    <time className="text-sm font-mono text-muted-foreground">
                      {item.year}
                    </time>
                    <h3 className="mt-1 font-semibold leading-tight">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {item.desc}
                    </p>
                  </>
                ) : (
                  <p className="mt-1 text-sm text-muted-foreground">
                    {item.desc}
                  </p>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
};

export default Experience;
