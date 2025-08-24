export default function IngredientsList(props) {
  const displayList = props.IngredientsListA.map((item, i) => <li key={i}>{item}</li>);

  return (
    <>
      {displayList.length > 0 ? (
        <section>
          <h2>Ingredients on hand:</h2>
          <ul>{displayList}</ul>
          {displayList.length > 2 ? (
            <>
              <section className="ready" ref={props.refs}>
                <div>
                  <h2> Ready for a recipe ?</h2>
                  <p> Generate a recipe from your list of ingredients</p>
                </div>
                <button className="recipe" onClick={props.handleClick}>
                  Get a recipe
                </button>
              </section>
            </>
          ) : null}
        </section>
      ) : null}
    </>
  );
}
