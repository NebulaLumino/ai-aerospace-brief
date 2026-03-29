import { NextRequest, NextResponse } from "next/server";
import { generateText } from "ai";

export const runtime = "edge";

export async function POST(req: NextRequest) {
  const {
    systemType,
    designPhase,
    missionProfile,
    operatingEnvironment,
    performanceParams,
    regulatoryFramework,
  } = await req.json();

  const { text } = await generateText({
    model: (await import("@ai-sdk/deepseek")).deepseek("deepseek-chat"),
    prompt: `You are an expert aerospace engineer with decades of experience in aircraft/spacecraft design, systems engineering, and defense contract documentation. Generate a comprehensive aerospace engineering technical brief based on the following details.

SYSTEM DETAILS:
- System/Platform Type: ${systemType}
- Design Phase: ${designPhase}
- Mission Profile: ${missionProfile}
- Operating Environment: ${operatingEnvironment}
- Key Performance Parameters: ${performanceParams}
- Regulatory Framework: ${regulatoryFramework}

Generate a complete aerospace engineering technical document including:

1. **System Overview & Requirements**
   - System classification and purpose
   - Operational requirements derived from mission profile
   - Key Performance Parameters (KPPs) with target values
   - Verification approach per requirement

2. **Design Justification**
   - Design philosophy and approach
   - Trade study summary (key decisions made and why)
   - Configuration selection rationale
   - Critical design features

3. **Performance Analysis Summary**
   - Flight envelope characterization (speed, altitude, range, endurance)
   - Payload capacity analysis
   - Structural load analysis summary
   - Propulsion system performance summary
   - Stability and control characteristics

4. **Safety & Redundancy Analysis (FMEA/FMECA Framework)**
   - Critical failure modes identified
   - Probability and severity assessment
   - Redundancy provisions
   - Fault detection and isolation
   - Crew/safety systems

5. **Avionics & Systems Summary**
   - Avionics architecture
   - Navigation and guidance systems
   - Communications systems
   - Mission systems and sensors

6. **Compliance Matrix**
   - ${regulatoryFramework} requirements checklist
   - Compliance status for each requirement
   - Open items and waivers

7. **Recommended Next Steps**
   - Key milestones for next design phase
   - Critical technical risks and mitigation plans
   - Recommended testing and validation approach

Use precise aerospace engineering terminology. Reference relevant standards (FAR, MIL-SPEC, EASA, NASA standards as applicable).`,
  });

  return NextResponse.json({ result: text });
}
