import { useEffect, useRef, useState } from "react";
import IngredientsList from "./IngredientsList";
import { getRecipeFromMistral } from "./ai.jsx";
import ReactMarkdown from "react-markdown";
export default function Ingredients() {
  const [IngredientsListA, setIngredientList] = useState([
    "Carrot",
    "Beans",
    "Bell Peppers",
    "Pasta",
  ]);
  const [recipeShown, setshowRecipe] = useState();
  const refRecipe = useRef(null);
  let myStyle = { margin: "2em" };

  function addIngredient(FormData) {
    let addItem = FormData.get("enteredIngredient");
    setIngredientList((prevList) => [...prevList, addItem]);
  }
  async function showRecipe() {
    // setshowRecipe((prev) => !prev);
    const response = await getRecipeFromMistral(IngredientsListA);

    setshowRecipe(response);
    console.log(response);
  }
  useEffect(() => {
    if (recipeShown !== "" && refRecipe !== null) {
      refRecipe.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [recipeShown]);
  return (
    <div style={myStyle}>
      <form className="Form2" action={addIngredient}>
        <input
          type="text"
          className="enteredIngredient"
          name="enteredIngredient"
          placeholder="eg: Oregano"
          aria-label="Add Ingredient"
        />
        <button className="myButton"> Add Ingredient</button>
      </form>

      <IngredientsList
        refs={refRecipe}
        IngredientsListA={IngredientsListA}
        handleClick={showRecipe}
      />
      <ReactMarkdown>{recipeShown}</ReactMarkdown>
    </div>
  );
}
