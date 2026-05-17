package com.example.krishi.demo.service;

import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.*;

@Service
@RequiredArgsConstructor
public class AiService {

    @Value("${openai.api.key:}")
    private String openAiApiKey;

    @Value("${openai.api.url:https://openrouter.ai/api/v1}")
    private String openAiBaseUrl;

    @Value("${openai.model:openai/gpt-3.5-turbo}")
    private String openAiModel;

    private final RestTemplate restTemplate;

    public String getResponse(String message, String language) {
        boolean isHindi = "hi".equalsIgnoreCase(language) || "hindi".equalsIgnoreCase(language);
        
        try {
            if (openAiApiKey != null && !openAiApiKey.isEmpty()) {
                return getOpenAiResponse(message, isHindi);
            }
        } catch (Exception e) {
            System.err.println("OpenAI API failed: " + e.getMessage());
        }
        
        return getLocalResponse(message, isHindi);
    }

    private String getOpenAiResponse(String message, boolean isHindi) {
        String systemPrompt = isHindi 
            ? "आप KrishiMitra AI हो, भारतीय किसानों की मदद करने वाला एक कृषि सहायक। हमेशा हिंदी में उत्तर दें। कम से कम 2-3 वाक्यों में स्पष्ट, व्यावहारिक जानकारी दें।"
            : "You are KrishiMitra AI, an agricultural assistant helping Indian farmers. Always answer in English. Provide clear, practical information in at least 2-3 sentences.";

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);
        headers.set("Authorization", "Bearer " + openAiApiKey);

        Map<String, Object> requestBody = new HashMap<>();
        requestBody.put("model", openAiModel);
        requestBody.put("messages", List.of(
            Map.of("role", "system", "content", systemPrompt),
            Map.of("role", "user", "content", message)
        ));
        requestBody.put("max_tokens", 300);
        requestBody.put("temperature", 0.7);

        HttpEntity<Map<String, Object>> request = new HttpEntity<>(requestBody, headers);
        
        ResponseEntity<Map> response = restTemplate.exchange(
            openAiBaseUrl + "/chat/completions",
            HttpMethod.POST,
            request,
            Map.class
        );
        
        if (response.getBody() != null) {
            List<Map<String, Object>> choices = (List<Map<String, Object>>) response.getBody().get("choices");
            if (choices != null && !choices.isEmpty()) {
                Map<String, Object> choice = choices.get(0);
                Map<String, String> messageObj = (Map<String, String>) choice.get("message");
                if (messageObj != null && messageObj.containsKey("content")) {
                    return messageObj.get("content").trim();
                }
            }
        }
        
        return getLocalResponse(message, isHindi);
    }

    private String getLocalResponse(String message, boolean isHindi) {
        message = message.toLowerCase();
        
        if (containsAny(message, "crop", "fasal", "फसल", "plant", "vegetable")) {
            return isHindi 
                ? "फसल के बारे में जानकारी के लिए, आप अपनी मिट्टी की रिपोर्ट अपलोड करें। हम आपकी मिट्टी के अनुसार सबसे अच्छी फसल की सिफारिश करेंगे।"
                : "To know about crops, upload your soil report. We will recommend the best crops based on your soil.";
        }
        
        if (containsAny(message, "fertilizer", "khad", "खाद", "manure")) {
            return isHindi
                ? "फर्टिलाइज़र के बारे में जानने के लिए अपनी मिट्टी की जांच करवाएं। NPK अनुपात के आधार पर सही खाद की सिफारिश की जाती है।"
                : "Get your soil tested for fertilizer recommendations. Proper NPK ratio is essential for crop growth.";
        }
        
        if (containsAny(message, "rain", "barish", "वर्षा", "monsoon")) {
            return isHindi
                ? "भारत में मानसून जून से सितंबर तक होता है। सिंचाई के लिए rainwater harvesting एक अच्छा विकल्प है।"
                : "Monsoon in India is from June to September. Rainwater harvesting is a good option for irrigation.";
        }
        
        if (containsAny(message, "soil", "mitti", "मिट्टी", "zameen")) {
            return isHindi
                ? "मिट्टी की जांच के लिए अपना soil health card अपलोड करें। हम आपको NPK अनुपात और pH बताएंगे।"
                : "Upload your soil health card to get NPK ratio and pH level analysis.";
        }
        
        if (containsAny(message, "wheat", "gehu", "गेहूं", "rice", "chawal", "धान")) {
            return isHindi
                ? "गेहूं नवंबर-दिसंबर में बोई जाती है और अप्रैल-मई में कटाई होती है। धान जून-जुलाई में बोएं।"
                : "Wheat is sown in November-December and harvested in April-May. Sow rice in June-July.";
        }
        
        if (containsAny(message, "pest", "keet", "कीट", "insect", "bug")) {
            return isHindi
                ? "कीटों से बचने के लिए organic pesticides का उपयोग करें। नीम का तेल एक अच्छा natural insecticide है।"
                : "Use organic pesticides to control pests. Neem oil is a good natural insecticide.";
        }
        
        if (containsAny(message, "water", "pani", "पानी", "irrigation", "sir")) {
            return isHindi
                ? "सिंचाई के लिए drip irrigation सबसे अच्छा है। यह पानी की बचत करता है और फसल को सही नमी देता है।"
                : "Drip irrigation is best for watering. It saves water and provides proper moisture to crops.";
        }
        
        if (containsAny(message, "loan", "lending", "credit", "lahan", "लोन", "credit card")) {
            return isHindi
                ? "किसान क्रेडिट कार्ड (KCC) के माध्यम से बैंक से कृषि ऋण ले सकते हैं। ब्याज दर कम होती है।"
                : "Farmers can get loans through Kisan Credit Card (KCC) from banks at lower interest rates.";
        }
        
        if (containsAny(message, "hello", "namaste", "नमस्ते", "hi", "hey")) {
            return isHindi
                ? "नमस्ते! मैं KrishiMitra AI हूं। मैं आपकी खेती में मदद कर सकता हूं। आप क्या जानना चाहते हैं?"
                : "Namaste! I am KrishiMitra AI. How can I help you with farming today?";
        }
        
        if (containsAny(message, "help", "madad", "मदद", "sahayata")) {
            return isHindi
                ? "मैं आपकी इन विषयों में मदद कर सकता हूं:\n- फसल की सिफारिश\n- मिट्टी का विश्लेषण\n- खाद और दवाई की जानकारी\n- सिंचाई के तरीके\n- मौसम और वर्षा\n- कीट नियंत्रण\n- कृषि ऋण\n\nबस पूछें!"
                : "I can help you with:\n- Crop recommendations\n- Soil analysis\n- Fertilizer and pesticides\n- Irrigation methods\n- Weather and rainfall\n- Pest control\n- Agricultural loans\n\nJust ask!";
        }
        
        return isHindi
            ? "मुझे इस विषय में अधिक जानकारी नहीं है। आप अपनी मिट्टी की रिपोर्ट अपलोड करें या कृषि विशेषज्ञ से संपर्क करें।"
            : "I don't have information about this. Upload your soil report or contact a farming expert.";
    }

    private boolean containsAny(String text, String... keywords) {
        for (String keyword : keywords) {
            if (text.contains(keyword.toLowerCase())) {
                return true;
            }
        }
        return false;
    }

}
