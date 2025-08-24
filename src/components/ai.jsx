import { HfInference  } from "@huggingface/inference";

// import fetch from "node-fetch";

const SYSTEM_PROMPT = `
You are an assistant that receives a list of ingredients that a user has and suggests a recipe that 
they could make with some or all of those ingredients.You dont need to use every ingredient they 
mentinoed in your recipe. The recipe can include additional ingredients they dint mention, but try 
not ot include too many extra ingredients. Format your response in markdown to make it easier to 
render to a web page

`;
// export async function getRecipeFromMistral() {
//   try {
//     const res = await fetch("https://catfact.ninja/fact");

//     if (!res.ok) throw new Error("API error");

//     const data = await res.json();
//     console.log("Data reterived", data);
//     return data.fact; // Make sure you're returning the correct property
//   } catch (err) {
//     console.error("Error in getRecipeFromMistral:", err);
//     return null;
//   }
// }

//const hf = process.env.VITE_HF_ACCESS_TOKEN;

// export async function getRecipeFromMistral(ingredientsArr) {
//   const ingredientsString = ingredientsArr.join(", ");
//   const prompt = `I have ${ingredientsString}. Please give me a recipe you would recommend I make.`;

//   fetch("https://catfact.ninja/fact").then((response) => {
//     if (!response.ok) {
//       throw new Error(`HTTP error! Status: ${response.status}`);
//     }
//     console.log(response.json());
//     return response.json();
//   });
// }
const client = new HfInference ( import.meta.env.VITE_HF_ACCESS_TOKEN);

export async function getRecipeFromMistral(ingredientsArr) {

  const ingredientsString = ingredientsArr.join(",");
  const prompt = `I have ${ingredientsString}. Please give me a recipe you would recommend I make.`;
  
  try {
    const response = await client.chatCompletion({
      model: "mistralai/Mixtral-8x7B-Instruct-v0.1",
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        {
          role: "user",
          content: `I have ${ingredientsString}.Please give me a recipe you would recommend
        I  make`,
        },
      ],
      max_tokens: 1024,
    });
    return response.choices[0].message.content;
  } catch (err) {
    console.log(err);
  }
}
