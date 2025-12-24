function Props({ tasks, Test }) {
  return (
    <>
      <h1> {tasks} </h1>

      <button onClick={() => Test()}>click</button>
    </>
  );
}

export default Props;
