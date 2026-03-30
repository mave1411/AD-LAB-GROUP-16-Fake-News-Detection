import dotenv from "dotenv";
dotenv.config(); 

import { InferenceClient } from "@huggingface/inference";

const client = new InferenceClient(process.env.HF_TOKEN);
 console.log("TOKEN:", process.env.HF_TOKEN);

export async function detectFakeNews(text) {
  try {
    const response = await client.textClassification({
    model: "mrm8488/bert-tiny-finetuned-fake-news-detection",
     	//model: "hamzab/roberta-fake-news-classification",
        //model: "FacebookAI/xlm-roberta-base",
     inputs: text,
    });

    return response[0];

  } catch (error) {
    console.error("ML Error:", error);
    throw error;
  }
}