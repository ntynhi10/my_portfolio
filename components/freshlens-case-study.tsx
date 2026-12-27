import Image from "next/image";
import Link from "next/link";
import { LinkArrow } from "@/components/link-arrow";
import type { Work } from "@/data/portfolio";

const sections = [
  ["overview", "Project overview"],
  ["problem", "Problem & scope"],
  ["contribution", "My contribution"],
  ["approach", "Integration approach"],
  ["decisions", "Interface decisions"],
  ["testing", "UI testing & UAT"],
  ["artifacts", "Selected artifacts"],
  ["evaluation", "Outcome & reflection"],
  ["resources", "Project resources"],
] as const;

const figures = [
  {
    title: "Successful classification",
    image: "/images/freshlens-success-detail.webp",
    full: "/images/freshlens-success.png",
    height: 690,
    alt: "FreshLens displaying a fresh apple prediction, confidence and latency",
    caption: "An uploaded image with the accepted fruit, freshness, confidence and latency shown alongside it.",
  },
  {
    title: "Image quality warning",
    image: "/images/freshlens-quality-warning-detail.webp",
    full: "/images/freshlens-quality-warning.png",
    height: 654,
    alt: "FreshLens warning that a camera image is blurred",
    caption: "A blurred camera image triggers a quality warning and guidance to capture a clearer image.",
  },
  {
    title: "Unsupported input",
    image: "/images/freshlens-out-of-scope-detail.webp",
    full: "/images/freshlens-out-of-scope.png",
    height: 651,
    alt: "FreshLens showing that a pomelo is outside the supported fruit types",
    caption: "The interface explains that the input cannot be recognized within the four supported fruit types.",
  },
];

function Heading({ index }: { index: number }) {
  const [id, title] = sections[index];
  return <h2 id={id}>{title}</h2>;
}

export function FreshLensCaseStudy({ work }: { work: Work }) {
  return <main className="hr-case">
    <div className="hr-case-shell">
      <Link className="hr-back" href="/#projects"><LinkArrow direction="left" /> Back to portfolio</Link>
      <header className="hr-hero">
        <p className="hr-eyebrow">Project analysis <span aria-hidden="true">/</span> Image processing</p>
        <h1>{work.title}<span className="hr-title-dot">.</span></h1>
        <div className="hr-meta">
          <div><span>Role</span><strong>{work.role}</strong></div>
          <div><span>Period</span><strong>October 2026</strong></div>
          <div><span>Application</span><strong>Streamlit</strong></div>
        </div>
      </header>

      <div className="hr-reading-layout">
        <aside>
          <nav className="hr-contents" aria-label="On this page">
            <p>On this page</p>
            <ol>{sections.map(([id, title]) => <li key={id}><a href={`#${id}`}>{title}</a></li>)}</ol>
          </nav>
        </aside>
        <article className="hr-reading">
          <section aria-labelledby="overview">
            <Heading index={0} />
            <p>Our team built FreshLens, an AI app that identifies the main fruit in a photo and labels it <strong>Fresh</strong> or <strong>Spoiled</strong> based on its appearance. It supports apples, bananas, oranges and tomatoes.</p>
            <p>I connected the upload and camera features to the team’s model in Streamlit. I tested how the interface displayed results and guided users when a photo was blurry or the fruit was outside the supported range.</p>
            <details className="model-evaluation">
              <summary>How the team evaluated the model</summary>
              <p>The team measured how often the EfficientNet-B0 convolutional neural network (CNN) correctly predicted both the fruit type and its freshness.</p>
              <ul className="hr-approach-list">
                <li><strong>Validation.</strong> On 1,187 images, the model achieved 99.16% joint accuracy and 99.13% joint macro F1.</li>
                <li><strong>External V2 rerun.</strong> Both predictions were correct for 75 of 81 images of supported fruit (92.59%). The team had already used this dataset to calibrate the check for supported inputs, so the rerun was not an independent test.</li>
              </ul>
            </details>
          </section>

          <section aria-labelledby="problem">
            <Heading index={1} />
            <p>Lighting, blur and framing can change how a fruit appears. The interface needed to explain when an image was unclear or the fruit was unsupported and keep the displayed result tied to the current input.</p>
            <p>The system classifies one main fruit at image level. It does not count fruits, segment individual objects or measure damaged areas pixel by pixel.</p>
          </section>

          <section aria-labelledby="contribution">
            <Heading index={2} />
            <p>My work focused on the Streamlit interface and integration with the team’s inference pipeline.</p>
            <ul className="hr-approach-list">
              <li>Built pages for diagnosis, evaluation, explanation and project information.</li>
              <li>Connected upload and camera inputs to inference and displayed the returned results.</li>
              <li>Separated quality warnings from unsupported-input messages and cleared stale results when the input changed.</li>
              <li>Tested the upload and camera flows to verify that the interface showed the correct result or warning for each image.</li>
              <li>Updated usage guidance and Docker configuration.</li>
            </ul>
          </section>

          <section aria-labelledby="approach">
            <Heading index={3} />
            <p>The interface follows the application’s image-processing flow.</p>
            <ol className="hr-approach-list">
              <li><strong>Receive the image.</strong> Accept an upload or camera capture and reject files that cannot be decoded.</li>
              <li><strong>Call the pipeline.</strong> The system corrects image orientation, checks quality and prepares the image for the CNN and support gate.</li>
              <li><strong>Present the decision.</strong> Show the fruit and condition when accepted, or explain the quality or scope warning.</li>
              <li><strong>Reset on change.</strong> Clear the previous result and heatmap when the image or configuration changes.</li>
            </ol>
          </section>

          <section aria-labelledby="decisions">
            <Heading index={4} />
            <div className="hr-decision-list">
              <div>
                <h3>Give quality warnings priority</h3>
                <p>When an image fails the quality policy, the interface asks the user to retake or select another image. The message explains the issue so the next action is clear.</p>
              </div>
              <div>
                <h3>Separate unsupported inputs</h3>
                <p>When quality passes and the support gate does not, the interface says there is insufficient evidence to recognize the image within the supported fruit types.</p>
              </div>
              <div>
                <h3>Keep results tied to the current image</h3>
                <p>Changing or removing an image clears its prediction and Grad-CAM output. Accepted results show the fruit, condition, confidence and prediction latency.</p>
              </div>
            </div>
          </section>

          <section aria-labelledby="testing">
            <Heading index={5} />
            <p>I tested the interface with uploaded images and photos taken with the camera. After each submission, I checked that the screen showed the expected result or warning for that image.</p>
            <ul className="hr-approach-list">
              <li><strong>Successful prediction.</strong> I checked that the fruit type, freshness label, confidence scores and prediction time appeared alongside the correct image.</li>
              <li><strong>Blurry photo.</strong> A blurred photo of an orange triggered a quality warning and a prompt to retake the photo.</li>
              <li><strong>Unsupported fruit.</strong> A photo of a pomelo triggered an out-of-scope message. The interface showed no fruit or freshness label.</li>
              <li><strong>Image change.</strong> When I replaced or removed the image, the previous prediction and heatmap disappeared.</li>
            </ul>
            <p><strong>User acceptance testing (UAT).</strong> My instructor reviewed the interface as the end user and approved the workflow.</p>
          </section>

          <section className="hr-artifacts" aria-labelledby="artifacts">
            <Heading index={6} />
            <p>These interface states show how the application communicates an accepted result and two different rejection reasons.</p>
            {figures.map((figure) => <figure key={figure.title}>
              <a className="hr-figure-image" href={figure.full} target="_blank" rel="noreferrer" aria-label={`Open full-size image of ${figure.title}`}>
                <Image src={figure.image} alt={figure.alt} width={1450} height={figure.height} unoptimized loading="lazy" />
              </a>
              <figcaption><strong>{figure.title}</strong><span>{figure.caption}</span></figcaption>
            </figure>)}
          </section>

          <section aria-labelledby="evaluation">
            <Heading index={7} />
            <p>I connected both the upload and camera inputs to the team’s prediction pipeline in Streamlit. I tested both flows to verify that the interface showed the right result or warning for the current photo.</p>
            <p>{work.reflection}</p>
          </section>

          <section aria-labelledby="resources">
            <Heading index={8} />
            <p>Explore the project repository for the application and implementation.</p>
            {work.links?.map((link) => <div className="hr-document-actions" key={link.url}>
              <a className="hr-drive-button" href={link.url} target="_blank" rel="noreferrer">{link.title} <LinkArrow direction="external" /></a>
            </div>)}
          </section>
        </article>
      </div>
    </div>
  </main>;
}
