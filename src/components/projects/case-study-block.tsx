import type { CaseStudyBlock, ProjectMedia } from "@/content/project-types";
import { contentProjectImage, pairProjectImage, ProjectFigure } from "./project-figure";

export function hasBlockContent(block: CaseStudyBlock<ProjectMedia>) {
  switch (block.kind) {
    case "text": return block.paragraphs.some((paragraph) => paragraph.trim().length > 0);
    case "list": return block.items.some((item) => item.trim().length > 0);
    case "gallery": return block.images.length > 0;
    case "flow": return block.nodes.length > 0;
    case "pending-results": return block.measures.length > 0;
    case "metrics": return block.measurements.length > 0;
    case "explanation": return block.items.length > 0;
    case "code": return block.code.trim().length > 0;
    default: return true;
  }
}

export function CaseStudyBlockView({ block }: { block: CaseStudyBlock<ProjectMedia> }) {
  switch (block.kind) {
    case "subheading":
      return <h3 className="case-study-subheading">{block.title}</h3>;
    case "text":
      return (
        <div className="case-study-text">
          {block.paragraphs.filter((paragraph) => paragraph.trim()).map((paragraph, index) => <p key={index}>{paragraph}</p>)}
        </div>
      );
    case "list":
      return (
        <ul className="editorial-bullets">
          {block.items.filter((item) => item.trim()).map((item, index) => <li key={index}>{item}</li>)}
        </ul>
      );
    case "gallery":
      return (
        <div className="case-study-gallery">
          {block.images.map((image) => (
            <ProjectFigure key={image.src} image={image} sizes={block.images.length === 1 ? contentProjectImage : pairProjectImage} />
          ))}
        </div>
      );
    case "diagram":
      return (
        <div className="case-study-diagram">
          <ProjectFigure image={block.image} sizes={contentProjectImage} />
          {block.description && <p>{block.description}</p>}
        </div>
      );
    case "comparison":
      return (
        <div className="case-study-gallery">
          <ProjectFigure image={block.before} sizes={pairProjectImage} label="Before" />
          <ProjectFigure image={block.after} sizes={pairProjectImage} label="After" />
        </div>
      );
    case "video":
      return (
        <figure className="case-study-video">
          <figcaption>{block.title}</figcaption>
          <video aria-label={block.title} controls preload="none" playsInline poster={block.poster} src={block.src}>
            {"captions" in block.accessibility && (
              <track kind="captions" src={block.accessibility.captions} srcLang="en" label="English" default />
            )}
            <a className="text-link" href={block.src}>Download the video</a>
          </video>
          {"transcript" in block.accessibility ? (
            <details className="video-transcript">
              <summary>Read the transcript</summary>
              <p>{block.accessibility.transcript}</p>
            </details>
          ) : <p>{block.accessibility.description}</p>}
        </figure>
      );
    case "metrics":
      return (
        <dl className="case-study-metrics">
          {block.measurements.map(({ label, value, context }) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd><strong>{value}</strong><span>{context}</span></dd>
            </div>
          ))}
        </dl>
      );
    case "flow":
      return (
        <ol className="architecture-flow">
          {block.nodes.map(({ label, detail }) => (
            <li key={label}><strong>{label}</strong><span>{detail}</span></li>
          ))}
        </ol>
      );
    case "pending-results":
      return (
        <div className="pending-results">
          <p>Illustrative measurement plan. Results will be added after verification.</p>
          <ul className="editorial-bullets">
            {block.measures.map((measure) => <li key={measure}>{measure}</li>)}
          </ul>
        </div>
      );
    case "code":
      return (
        <figure className="case-study-code">
          <figcaption><strong>{block.language}</strong><span>{block.caption}</span></figcaption>
          <pre><code>{block.code}</code></pre>
        </figure>
      );
    case "explanation":
      return (
        <dl className="case-study-explanation">
          {block.items.map(({ title, detail }) => (
            <div key={title}><dt>{title}</dt><dd>{detail}</dd></div>
          ))}
        </dl>
      );
  }
}
