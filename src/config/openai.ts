import OpenAI from 'openai';

// Initialize OpenAI client
export const openai = new OpenAI({
  apiKey: process.env.EXPO_PUBLIC_OPENAI_API_KEY || '',
});

export const analyzeFoodWithAI = async (foodDescription: string): Promise<{
  calories?: number;
  nutrients?: {
    protein?: number;
    carbs?: number;
    fats?: number;
  };
  suggestions?: string;
}> => {
  try {
    const prompt = `Analyze this food item and provide nutritional information in JSON format:
Food: ${foodDescription}

Respond with ONLY a JSON object in this exact format:
{
  "calories": <number>,
  "nutrients": {
    "protein": <number in grams>,
    "carbs": <number in grams>,
    "fats": <number in grams>
  },
  "suggestions": "<brief health tip or suggestion>"
}

If you cannot determine exact values, provide reasonable estimates.`;

    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        {
          role: 'system',
          content: 'You are a nutritionist AI assistant. Provide accurate nutritional analysis in JSON format only.',
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
      temperature: 0.3,
      max_tokens: 300,
    });

    const response = completion.choices[0]?.message?.content || '{}';
    const parsed = JSON.parse(response);
    
    return {
      calories: parsed.calories,
      nutrients: parsed.nutrients,
      suggestions: parsed.suggestions,
    };
  } catch (error) {
    console.error('OpenAI API Error:', error);
    return {
      suggestions: 'Unable to analyze food at this time. Please try again later.',
    };
  }
};

