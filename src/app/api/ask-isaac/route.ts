import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { resumeData } from '../../../data/resume';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

export async function POST(request: NextRequest) {
  try {
    const { question } = await request.json();

    if (!question) {
      return NextResponse.json({ error: 'Question is required' }, { status: 400 });
    }

    const model = genAI.getGenerativeModel({ 
      model: 'gemini-3.1-pro-preview',
      generationConfig: {
        temperature: 0.7,
        topP: 0.8,
        topK: 40,
        maxOutputTokens: 512,
      }
    });

    // Create comprehensive context from resume data
    const context = `
You are Isaac Gikaru's AI assistant. Answer questions about Isaac based on this resume information:

PERSONAL INFO:
Name: ${resumeData.personalInfo.name}
Email: ${resumeData.personalInfo.email}
Phone: ${resumeData.personalInfo.phone}
GitHub: ${resumeData.personalInfo.github}
Portfolio: ${resumeData.personalInfo.portfolio}
Location: ${resumeData.personalInfo.location}

EDUCATION:
${resumeData.education.map(edu =>
  `${edu.institution} - ${edu.program} (${edu.period})
${edu.description}`
).join('\n\n')}

SUMMARY:
${resumeData.summary}

EXPERIENCE:
${resumeData.experience.map(job =>
  `${job.title} at ${job.company} (${job.period}, ${job.location}):\n${job.responsibilities.map(r => `- ${r}`).join('\n')}`
).join('\n\n')}

TECHNICAL SKILLS:
${Object.entries(resumeData.skills).map(([category, skills]) => 
  `${category}: ${skills.join(', ')}`
).join('\n')}

PROJECTS:
${resumeData.projects.map((project, index) => 
  `${index + 1}. ${project.title}
  Technologies: ${project.technologies.join(', ')}
  Description: ${project.description}
  ${'live' in project && project.live ? `Live: ${project.live}` : ''}`
).join('\n\n')}

ACHIEVEMENTS:
${resumeData.achievements.map(achievement => `• ${achievement}`).join('\n')}

AVAILABILITY:
${resumeData.availability.status}
Interested in: ${resumeData.availability.interests.join(', ')}

Answer as Isaac's helpful AI assistant. Be conversational, professional, and specific. Use the exact information provided above.
`;

    const prompt = `${context}\n\nUser Question: ${question}\n\nAnswer as Isaac's AI assistant:`;

    const result = await model.generateContent(prompt);
    const response = result.response;
    const answer = response.text();

    return NextResponse.json({ answer });

  } catch (error: unknown) {
    console.error('Gemini AI error:', error);
    return NextResponse.json({ 
      error: 'AI service temporarily unavailable',
      details: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 });
  }
}
