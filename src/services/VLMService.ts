import Anthropic from '@anthropic-ai/sdk';
import { SceneAnalysis } from '../types/SceneAnalysis';
import { DebugLogger } from './DebugLogger';
import { TerminalLogger } from '../utils/terminalLogger';

export class VLMService {
  private client: Anthropic;
  private model: string = 'claude-3-7-sonnet-20250219';

  constructor(apiKey: string) {
    DebugLogger.info('VLMService', 'Initializing Anthropic client');
    this.client = new Anthropic({
      apiKey,
      dangerouslyAllowBrowser: true // Required for browser/Quest usage
    });
    DebugLogger.success('VLMService', `Client initialized with model: ${this.model}`);
  }

  async analyzeImage(base64Image: string): Promise<SceneAnalysis> {
    try {
      DebugLogger.info('VLMService', `Calling Claude API (${this.model})...`);
      const startTime = Date.now();

      const response = await this.client.messages.create({
        model: this.model,
        max_tokens: 1024,
        messages: [
          {
            role: 'user',
            content: [
              {
                type: 'image',
                source: {
                  type: 'base64',
                  media_type: 'image/jpeg',
                  data: base64Image,
                },
              },
              {
                type: 'text',
                text: `CRITICAL TASK: Your PRIMARY objective is to extract and transcribe ANY visible text from this image of someone reading a book.

Look carefully at the book pages in the image. Even if the text is:
- Partially visible or cut off
- Slightly blurry or at an angle
- Mixed with other content
- Small or faint

YOU MUST attempt to read and transcribe it. Extract at least a few words or a sentence fragment if any text is visible.

After extracting text, analyze the mood, setting, time of day, weather (if mentioned in the text or visible in the scene), and emotional intensity (1-10) of the content.

Return ONLY a valid JSON object with this exact structure:
{
  "mood": "tense" | "peaceful" | "mysterious",
  "setting": "urban" | "forest" | "ocean" | "indoor" | "space" | "fantasy" | "historical",
  "time_of_day": "morning" | "afternoon" | "evening" | "night",
  "weather": "clear" | "rainy" | "stormy" | "snowy" | "foggy" | "none",
  "intensity": 1-10,
  "detected_text_snippet": "transcribed text from the book - EVEN PARTIAL TEXT IS VALUABLE"
}

CRITICAL MOOD RESTRICTION: The "mood" field MUST be one of these THREE options ONLY:
- "tense" - for suspenseful, scary, anxious, action-packed, or intense content
- "peaceful" - for calm, serene, happy, relaxing, or gentle content
- "mysterious" - for enigmatic, curious, strange, magical, or uncertain content

Map ALL other emotional tones to one of these three. Examples:
- Romantic/whimsical/joyful → "peaceful"
- Dark/horror/violent → "tense"
- Adventurous/exciting → "tense"
- Fantasy/wonder → "mysterious"

IMPORTANT: Only use "Unable to detect text" if there is genuinely NO readable text anywhere in the image. Otherwise, transcribe whatever you can read.`,
              },
            ],
          },
        ],
      });

      const duration = Date.now() - startTime;
      DebugLogger.success('VLMService', `API call completed in ${(duration / 1000).toFixed(2)}s`);

      const textContent = response.content.find((block) => block.type === 'text');
      if (!textContent || textContent.type !== 'text') {
        DebugLogger.error('VLMService', 'No text content in API response');
        throw new Error('No text content in response');
      }

      DebugLogger.info('VLMService', 'Parsing response JSON...');
      return this.parseResponse(textContent.text);
    } catch (error) {
      DebugLogger.error('VLMService', `API error: ${error}`);
      // Return default fallback scene
      return this.getFallbackScene();
    }
  }

  private parseResponse(rawResponse: string): SceneAnalysis {
    try {
      // Extract JSON from response (in case there's extra text)
      const jsonMatch = rawResponse.match(/\{[\s\S]*\}/);
      if (!jsonMatch) {
        DebugLogger.error('VLMService', 'No JSON found in VLM response');
        throw new Error('No JSON found in response');
      }

      const parsed = JSON.parse(jsonMatch[0]);

      // Validate the response structure
      if (!this.isValidSceneAnalysis(parsed)) {
        DebugLogger.error('VLMService', 'Invalid scene analysis structure from VLM');
        throw new Error('Invalid scene analysis structure');
      }

      DebugLogger.success(
        'VLMService',
        `Parsed: ${parsed.mood}/${parsed.setting}/${parsed.time_of_day}/${parsed.weather}`
      );
      TerminalLogger.success(
        'VLMService',
        `📚 Scene Analysis: ${parsed.mood.toUpperCase()} | ${parsed.setting} | ${parsed.time_of_day} | ${parsed.weather} | intensity: ${parsed.intensity}/10`
      );

      if (parsed.detected_text_snippet && parsed.detected_text_snippet !== 'Unable to detect text') {
        DebugLogger.info('VLMService', `Text detected: "${parsed.detected_text_snippet.substring(0, 50)}..."`);
        TerminalLogger.info('VLMService', `📖 Detected text: "${parsed.detected_text_snippet.substring(0, 100)}${parsed.detected_text_snippet.length > 100 ? '...' : ''}"`);
      }

      return parsed;
    } catch (error) {
      DebugLogger.error('VLMService', `Parse error: ${error}`);
      return this.getFallbackScene();
    }
  }

  private isValidSceneAnalysis(obj: any): obj is SceneAnalysis {
    return (
      typeof obj === 'object' &&
      typeof obj.mood === 'string' &&
      typeof obj.setting === 'string' &&
      typeof obj.time_of_day === 'string' &&
      typeof obj.weather === 'string' &&
      typeof obj.intensity === 'number' &&
      typeof obj.detected_text_snippet === 'string'
    );
  }

  private getFallbackScene(): SceneAnalysis {
    DebugLogger.warn('VLMService', 'Using fallback scene (peaceful/indoor)');
    TerminalLogger.warn('VLMService', '⚠️  API error - using fallback peaceful scene');
    return {
      mood: 'peaceful',
      setting: 'indoor',
      time_of_day: 'afternoon',
      weather: 'none',
      intensity: 5,
      detected_text_snippet: 'Unable to detect text',
    };
  }
}
