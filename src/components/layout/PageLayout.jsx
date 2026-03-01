import TopBar from './TopBar'
import ContextHeader from './ContextHeader'
import PrimaryWorkspace from './PrimaryWorkspace'
import SecondaryPanel from './SecondaryPanel'
import ProofFooter from './ProofFooter'

function PageLayout({
  appName,
  currentStep,
  totalSteps,
  status,
  headline,
  subtext,
  children,
  sidebarContent,
  proofItems,
  onProofChange,
  showSidebar = true,
  showFooter = true,
}) {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--color-background)]">
      <TopBar
        appName={appName}
        currentStep={currentStep}
        totalSteps={totalSteps}
        status={status}
      />

      <ContextHeader headline={headline} subtext={subtext} />

      <div className="flex-1 flex flex-col lg:flex-row">
        <PrimaryWorkspace>{children}</PrimaryWorkspace>

        {showSidebar && (
          <SecondaryPanel>{sidebarContent}</SecondaryPanel>
        )}
      </div>

      {showFooter && (
        <ProofFooter items={proofItems} onChange={onProofChange} />
      )}
    </div>
  )
}

PageLayout.TopBar = TopBar
PageLayout.ContextHeader = ContextHeader
PageLayout.PrimaryWorkspace = PrimaryWorkspace
PageLayout.SecondaryPanel = SecondaryPanel
PageLayout.ProofFooter = ProofFooter

export default PageLayout
